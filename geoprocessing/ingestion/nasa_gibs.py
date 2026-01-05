"""
NASA GIBS Ingestion Pipeline
Fetches imagery tiles from NASA Global Imagery Browse Services
"""

import httpx
from datetime import datetime
from typing import List, Dict, Any, Optional
from .base import BaseIngestionPipeline, BoundingBox, IngestionResult


class NASAGIBSPipeline(BaseIngestionPipeline):
    """
    Pipeline for ingesting imagery from NASA GIBS (Global Imagery Browse Services).
    
    GIBS provides access to MODIS, VIIRS, and other satellite imagery
    through WMTS (Web Map Tile Service).
    
    Documentation: https://wiki.earthdata.nasa.gov/display/GIBS
    """
    
    BASE_URL = "https://gibs.earthdata.nasa.gov/wmts/epsg4326/best"
    
    # Available products
    PRODUCTS = {
        "MODIS_Terra_CorrectedReflectance_TrueColor": {
            "name": "MODIS Terra True Color",
            "resolution": "250m",
            "format": "jpg",
            "matrix_set": "250m",
        },
        "MODIS_Aqua_CorrectedReflectance_TrueColor": {
            "name": "MODIS Aqua True Color",
            "resolution": "250m",
            "format": "jpg",
            "matrix_set": "250m",
        },
        "VIIRS_SNPP_CorrectedReflectance_TrueColor": {
            "name": "VIIRS SNPP True Color",
            "resolution": "250m",
            "format": "jpg",
            "matrix_set": "250m",
        },
        "MODIS_Aqua_Thermal_Anomalies_Day": {
            "name": "MODIS Thermal Anomalies (Day)",
            "resolution": "1km",
            "format": "png",
            "matrix_set": "1km",
        },
        "VIIRS_NOAA20_Thermal_Anomalies_375m_Day": {
            "name": "VIIRS Thermal Anomalies (Day)",
            "resolution": "375m",
            "format": "png",
            "matrix_set": "500m",
        },
    }
    
    @property
    def source_id(self) -> str:
        return "nasa_gibs"
    
    @property
    def source_name(self) -> str:
        return "NASA GIBS"
    
    def get_available_products(self) -> List[str]:
        return list(self.PRODUCTS.keys())
    
    def get_update_frequency(self) -> str:
        return "daily"
    
    def build_tile_url(
        self,
        product: str,
        date: str,
        z: int,
        y: int,
        x: int
    ) -> str:
        """Build URL for a specific tile"""
        product_config = self.PRODUCTS.get(product, {})
        matrix_set = product_config.get("matrix_set", "250m")
        fmt = product_config.get("format", "jpg")
        
        return (
            f"{self.BASE_URL}/{product}/default/{date}/"
            f"{matrix_set}/{z}/{y}/{x}.{fmt}"
        )
    
    async def fetch(
        self,
        bounds: BoundingBox,
        date_start: datetime,
        date_end: datetime,
        products: Optional[List[str]] = None,
        zoom_level: int = 6,
        **kwargs
    ) -> IngestionResult:
        """
        Fetch GIBS tiles for the specified region and date range.
        
        Args:
            bounds: Geographic bounding box
            date_start: Start date
            date_end: End date
            products: List of product IDs to fetch
            zoom_level: Tile zoom level (default 6)
        """
        if products is None:
            products = ["MODIS_Terra_CorrectedReflectance_TrueColor"]
        
        errors = []
        items_ingested = 0
        
        # Calculate tile range for bounds
        tiles = self._calculate_tiles(bounds, zoom_level)
        
        async with httpx.AsyncClient(timeout=30.0) as client:
            # For demonstration, just fetch metadata
            # TODO: Implement actual tile fetching and storage
            
            for product in products:
                if product not in self.PRODUCTS:
                    errors.append(f"Unknown product: {product}")
                    continue
                
                # In a real implementation, iterate through dates and tiles
                date_str = date_start.strftime("%Y-%m-%d")
                
                # Test connectivity
                try:
                    test_url = self.build_tile_url(product, date_str, 4, 2, 3)
                    response = await client.head(test_url)
                    if response.status_code == 200:
                        items_ingested += 1
                except Exception as e:
                    errors.append(f"Failed to fetch {product}: {str(e)}")
        
        return IngestionResult(
            success=len(errors) == 0,
            source=self.source_id,
            items_ingested=items_ingested,
            errors=errors,
            metadata={
                "products": products,
                "bounds": bounds.to_tuple(),
                "date_range": {
                    "start": date_start.isoformat(),
                    "end": date_end.isoformat(),
                },
                "zoom_level": zoom_level,
            }
        )
    
    async def validate(self, data: Any) -> bool:
        """Validate GIBS tile data"""
        # TODO: Implement validation (check format, size, etc.)
        return True
    
    def _calculate_tiles(self, bounds: BoundingBox, zoom: int) -> List[tuple]:
        """Calculate tile coordinates for a bounding box at given zoom level"""
        # GIBS uses geographic (lat/lon) tiles
        # This is a simplified calculation
        
        # Each tile at zoom z covers 360/(2^z) degrees longitude
        # and 180/(2^z) degrees latitude
        
        tile_size_lon = 360.0 / (2 ** zoom)
        tile_size_lat = 180.0 / (2 ** zoom)
        
        x_min = int((bounds.west + 180) / tile_size_lon)
        x_max = int((bounds.east + 180) / tile_size_lon)
        y_min = int((90 - bounds.north) / tile_size_lat)
        y_max = int((90 - bounds.south) / tile_size_lat)
        
        tiles = []
        for x in range(x_min, x_max + 1):
            for y in range(y_min, y_max + 1):
                tiles.append((zoom, x, y))
        
        return tiles
