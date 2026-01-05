"""
Geoprocessing Ingestion Module
Pipelines for ingesting data from various sources
"""

from .base import BaseIngestionPipeline, BoundingBox, IngestionResult
from .nasa_gibs import NASAGIBSPipeline
from .celestrak import CelesTrakPipeline

__all__ = [
    'BaseIngestionPipeline',
    'BoundingBox',
    'IngestionResult',
    'NASAGIBSPipeline',
    'CelesTrakPipeline',
]
