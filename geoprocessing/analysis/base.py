"""
Base Analysis Module
Abstract base class for analysis operations
"""

from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import List, Optional, Dict, Any
from datetime import datetime


@dataclass  
class AnalysisResult:
    """Result of an analysis operation"""
    success: bool
    analysis_type: str
    region_id: str
    findings: List[Dict[str, Any]]
    confidence: float
    metadata: Dict[str, Any]
    timestamp: str = None
    
    def __post_init__(self):
        if self.timestamp is None:
            self.timestamp = datetime.utcnow().isoformat()


class BaseAnalysisModule(ABC):
    """
    Abstract base class for analysis modules.
    
    Analysis modules process ingested data to extract insights.
    """
    
    def __init__(self, config: Dict[str, Any] = None):
        self.config = config or {}
        self.name = self.__class__.__name__
    
    @property
    @abstractmethod
    def analysis_type(self) -> str:
        """Type identifier for this analysis"""
        pass
    
    @property
    @abstractmethod
    def description(self) -> str:
        """Human-readable description of this analysis"""
        pass
    
    @property
    def required_inputs(self) -> List[str]:
        """List of required input data types"""
        return []
    
    @abstractmethod
    async def analyze(
        self,
        region_id: str,
        date_range: tuple,
        **kwargs
    ) -> AnalysisResult:
        """
        Run the analysis.
        
        Args:
            region_id: Region to analyze
            date_range: (start_date, end_date) tuple
            **kwargs: Additional parameters
            
        Returns:
            AnalysisResult with findings
        """
        pass
    
    @abstractmethod
    async def validate_inputs(self, **kwargs) -> bool:
        """Validate that required inputs are available"""
        pass
