"""
CelesTrak TLE Ingestion Pipeline
Fetches satellite TLE (Two-Line Element) data from CelesTrak
"""

import httpx
from datetime import datetime
from typing import List, Dict, Any, Optional
from dataclasses import dataclass
from .base import BaseIngestionPipeline, BoundingBox, IngestionResult


@dataclass
class TLE:
    """Two-Line Element set for a satellite"""
    name: str
    line1: str
    line2: str
    norad_id: int
    
    @classmethod
    def from_lines(cls, name: str, line1: str, line2: str) -> 'TLE':
        norad_id = int(line1[2:7])
        return cls(name=name.strip(), line1=line1, line2=line2, norad_id=norad_id)


class CelesTrakPipeline(BaseIngestionPipeline):
    """
    Pipeline for ingesting TLE data from CelesTrak.
    
    CelesTrak provides free access to satellite orbital elements
    for tracking and prediction.
    
    Documentation: https://celestrak.org/
    """
    
    BASE_URL = "https://celestrak.org/NORAD/elements/gp.php"
    
    # Available satellite groups
    GROUPS = {
        "stations": "Space Stations (ISS, etc.)",
        "visual": "Brightest satellites",
        "active": "Active satellites",
        "weather": "Weather satellites",
        "noaa": "NOAA satellites",
        "goes": "GOES satellites",
        "resource": "Earth resources",
        "sarsat": "Search & Rescue",
        "dmc": "Disaster Monitoring",
        "tdrss": "Tracking & Data Relay",
        "geo": "Geostationary",
        "intelsat": "Intelsat",
        "ses": "SES",
        "iridium": "Iridium",
        "iridium-next": "Iridium NEXT",
        "starlink": "Starlink",
        "oneweb": "OneWeb",
        "planet": "Planet",
        "spire": "Spire",
        "gps-ops": "GPS Operational",
        "glo-ops": "GLONASS Operational",
        "beidou": "Beidou",
        "galileo": "Galileo",
        "sbas": "SBAS",
        "nnss": "Navy Navigation",
        "musson": "Russian LEO Nav",
        "science": "Space & Earth Science",
        "geodetic": "Geodetic",
        "engineering": "Engineering",
        "education": "Education",
        "military": "Miscellaneous Military",
        "radar": "Radar Calibration",
        "cubesat": "CubeSats",
        "other": "Other",
        "last-30-days": "Launched in last 30 days",
    }
    
    @property
    def source_id(self) -> str:
        return "celestrak"
    
    @property
    def source_name(self) -> str:
        return "CelesTrak"
    
    def get_available_products(self) -> List[str]:
        return list(self.GROUPS.keys())
    
    def get_update_frequency(self) -> str:
        return "multiple times daily"
    
    async def fetch(
        self,
        bounds: BoundingBox,
        date_start: datetime,
        date_end: datetime,
        groups: Optional[List[str]] = None,
        **kwargs
    ) -> IngestionResult:
        """
        Fetch TLE data from CelesTrak.
        
        Note: CelesTrak returns current TLEs only, not historical.
        The date parameters are used for filtering/caching purposes.
        
        Args:
            bounds: Not used for TLE fetching (global data)
            date_start: For reference only
            date_end: For reference only
            groups: List of satellite groups to fetch
        """
        if groups is None:
            groups = ["stations", "active"]
        
        errors = []
        all_tles = []
        
        async with httpx.AsyncClient(timeout=30.0) as client:
            for group in groups:
                if group not in self.GROUPS:
                    errors.append(f"Unknown group: {group}")
                    continue
                
                try:
                    response = await client.get(
                        self.BASE_URL,
                        params={
                            "GROUP": group,
                            "FORMAT": "TLE",
                        }
                    )
                    response.raise_for_status()
                    
                    # Parse TLE data
                    tles = self._parse_tle_response(response.text)
                    all_tles.extend(tles)
                    
                except Exception as e:
                    errors.append(f"Failed to fetch {group}: {str(e)}")
        
        return IngestionResult(
            success=len(errors) == 0,
            source=self.source_id,
            items_ingested=len(all_tles),
            errors=errors,
            metadata={
                "groups": groups,
                "satellites": [tle.norad_id for tle in all_tles],
                "fetch_time": datetime.utcnow().isoformat(),
            }
        )
    
    async def fetch_by_norad_id(self, norad_id: int) -> Optional[TLE]:
        """Fetch TLE for a specific satellite by NORAD ID"""
        async with httpx.AsyncClient(timeout=30.0) as client:
            try:
                response = await client.get(
                    self.BASE_URL,
                    params={
                        "CATNR": norad_id,
                        "FORMAT": "TLE",
                    }
                )
                response.raise_for_status()
                
                tles = self._parse_tle_response(response.text)
                return tles[0] if tles else None
                
            except Exception:
                return None
    
    async def validate(self, data: Any) -> bool:
        """Validate TLE data"""
        if not isinstance(data, TLE):
            return False
        
        # Basic TLE format validation
        if len(data.line1) != 69 or len(data.line2) != 69:
            return False
        
        if not data.line1.startswith("1 ") or not data.line2.startswith("2 "):
            return False
        
        return True
    
    def _parse_tle_response(self, text: str) -> List[TLE]:
        """Parse TLE data from response text"""
        lines = text.strip().split('\n')
        tles = []
        
        i = 0
        while i < len(lines) - 2:
            # TLE format: name, line1, line2
            name = lines[i].strip()
            line1 = lines[i + 1].strip() if i + 1 < len(lines) else ""
            line2 = lines[i + 2].strip() if i + 2 < len(lines) else ""
            
            # Validate it's a proper TLE
            if line1.startswith("1 ") and line2.startswith("2 "):
                try:
                    tle = TLE.from_lines(name, line1, line2)
                    tles.append(tle)
                except Exception:
                    pass  # Skip malformed entries
            
            i += 3
        
        return tles
