"""
Base Ingestion Pipeline
Abstract base class for data ingestion
"""

from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import List, Optional, Dict, Any
from datetime import datetime


@dataclass
class BoundingBox:
    """Geographic bounding box"""
    north: float
    south: float
    east: float
    west: float
    
    def to_tuple(self) -> tuple:
        return (self.west, self.south, self.east, self.north)
    
    def contains(self, lat: float, lon: float) -> bool:
        return (self.south <= lat <= self.north and 
                self.west <= lon <= self.east)


@dataclass
class IngestionResult:
    """Result of an ingestion operation"""
    success: bool
    source: str
    items_ingested: int
    errors: List[str]
    metadata: Dict[str, Any]
    timestamp: str = None
    
    def __post_init__(self):
        if self.timestamp is None:
            self.timestamp = datetime.utcnow().isoformat()


class BaseIngestionPipeline(ABC):
    """
    Abstract base class for data ingestion pipelines.
    
    All data source ingestion classes should inherit from this
    and implement the required methods.
    """
    
    def __init__(self, config: Dict[str, Any] = None):
        self.config = config or {}
        self.name = self.__class__.__name__
    
    @property
    @abstractmethod
    def source_id(self) -> str:
        """Unique identifier for this data source"""
        pass
    
    @property
    @abstractmethod
    def source_name(self) -> str:
        """Human-readable name for this data source"""
        pass
    
    @abstractmethod
    async def fetch(
        self,
        bounds: BoundingBox,
        date_start: datetime,
        date_end: datetime,
        **kwargs
    ) -> IngestionResult:
        """
        Fetch data from the source.
        
        Args:
            bounds: Geographic bounding box
            date_start: Start date for data
            date_end: End date for data
            **kwargs: Additional source-specific parameters
            
        Returns:
            IngestionResult with status and metadata
        """
        pass
    
    @abstractmethod
    async def validate(self, data: Any) -> bool:
        """
        Validate ingested data.
        
        Args:
            data: The data to validate
            
        Returns:
            True if valid, False otherwise
        """
        pass
    
    async def store(self, data: Any, metadata: Dict[str, Any]) -> bool:
        """
        Store ingested data.
        
        Default implementation - override for custom storage.
        
        Args:
            data: The data to store
            metadata: Associated metadata
            
        Returns:
            True if stored successfully
        """
        # TODO: Implement storage to PostGIS/file system
        raise NotImplementedError("Storage not yet implemented")
    
    def get_available_products(self) -> List[str]:
        """Get list of available products from this source"""
        return []
    
    def get_update_frequency(self) -> str:
        """Get typical update frequency of this source"""
        return "unknown"
    
    def requires_authentication(self) -> bool:
        """Check if this source requires authentication"""
        return False
