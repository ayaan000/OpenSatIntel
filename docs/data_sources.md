# Data Sources Catalog

This document catalogs all open data sources integrated or planned for OpenSatIntel.

> **Important**: All sources listed here are free, open, and legally accessible. No classified, paid, or private data sources are used.

---

## Satellite & Earth Observation

### NASA GIBS (Global Imagery Browse Services)

| Attribute | Value |
|-----------|-------|
| **Provider** | NASA Earthdata |
| **Protocol** | WMTS, WMS |
| **Products** | MODIS, VIIRS, Landsat, Sentinel |
| **Resolution** | 250m - 30m |
| **Update** | Daily (most products) |
| **Coverage** | Global |
| **API Docs** | https://wiki.earthdata.nasa.gov/display/GIBS |
| **Status** | ✅ Implemented |

```
Endpoint: https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/
Products Used:
- MODIS_Terra_CorrectedReflectance_TrueColor
- VIIRS_SNPP_CorrectedReflectance_TrueColor
- MODIS_Aqua_Thermal_Anomalies_Day
```

### Sentinel-2 (ESA Copernicus)

| Attribute | Value |
|-----------|-------|
| **Provider** | European Space Agency |
| **Protocol** | STAC, WCS |
| **Products** | Optical imagery (13 bands) |
| **Resolution** | 10m - 60m |
| **Update** | 5-day revisit |
| **Coverage** | Global land |
| **API Docs** | https://dataspace.copernicus.eu/ |
| **Status** | 🔄 Planned |

```
Access Methods:
- Copernicus Data Space Ecosystem (CDSE)
- Sentinel Hub (limited free tier)
- AWS Open Data (requester pays)
```

### Landsat 8/9 (USGS)

| Attribute | Value |
|-----------|-------|
| **Provider** | USGS / NASA |
| **Protocol** | STAC, EarthExplorer |
| **Products** | Optical + Thermal (11 bands) |
| **Resolution** | 30m (optical), 100m (thermal) |
| **Update** | 16-day revisit |
| **Coverage** | Global |
| **API Docs** | https://www.usgs.gov/landsat-missions |
| **Status** | 🔄 Planned |

### MODIS (Terra/Aqua)

| Attribute | Value |
|-----------|-------|
| **Provider** | NASA |
| **Protocol** | OPeNDAP, GIBS |
| **Products** | 36 spectral bands |
| **Resolution** | 250m - 1km |
| **Update** | 1-2 days |
| **Coverage** | Global |
| **Status** | ✅ Via GIBS |

### VIIRS (Suomi NPP / NOAA-20)

| Attribute | Value |
|-----------|-------|
| **Provider** | NASA / NOAA |
| **Protocol** | GIBS, FIRMS |
| **Products** | Night lights, fire detection |
| **Resolution** | 375m - 750m |
| **Update** | Daily |
| **Coverage** | Global |
| **Status** | ✅ Via GIBS |

---

## Space Objects & Satellites

### CelesTrak

| Attribute | Value |
|-----------|-------|
| **Provider** | CelesTrak / AGI |
| **Protocol** | HTTP (TLE files) |
| **Products** | Two-Line Element sets |
| **Update** | Multiple times daily |
| **Coverage** | All tracked objects |
| **API Docs** | https://celestrak.org/ |
| **Status** | ✅ Implemented |

```
TLE Categories Used:
- Active satellites
- Weather satellites
- Earth observation
- GPS operational
- Amateur radio
- Space stations
```

### Space-Track.org

| Attribute | Value |
|-----------|-------|
| **Provider** | 18th Space Control Squadron |
| **Protocol** | REST API |
| **Products** | TLE, ephemeris, conjunctions |
| **Update** | Continuous |
| **Coverage** | All tracked objects |
| **Status** | 🔄 Planned (requires registration) |

---

## Maritime (AIS)

### NOAA AIS Data

| Attribute | Value |
|-----------|-------|
| **Provider** | NOAA / US Coast Guard |
| **Protocol** | CSV Downloads |
| **Products** | Historical AIS positions |
| **Resolution** | ~5 minute intervals |
| **Coverage** | US waters (primarily) |
| **API Docs** | https://marinecadastre.gov/ais/ |
| **Status** | 🔄 Planned |

### MarineTraffic (Limited)

| Attribute | Value |
|-----------|-------|
| **Provider** | MarineTraffic |
| **Protocol** | HTTP (public pages) |
| **Products** | Port arrivals, vessel info |
| **Status** | ⚠️ Public data only |

---

## Aviation (ADS-B)

### OpenSky Network

| Attribute | Value |
|-----------|-------|
| **Provider** | OpenSky Network Association |
| **Protocol** | REST API |
| **Products** | Live aircraft positions |
| **Rate Limit** | Anonymous: 100/day, Registered: 1000/day |
| **Coverage** | Global (receiver-dependent) |
| **API Docs** | https://openskynetwork.github.io/opensky-api/ |
| **Status** | ✅ Implemented |

```python
# Example API Call
GET https://opensky-network.org/api/states/all?lamin=0&lomin=-73&lamax=12&lomax=-59
# Returns all aircraft over Venezuela
```

### ADS-B Exchange

| Attribute | Value |
|-----------|-------|
| **Provider** | ADS-B Exchange |
| **Protocol** | API |
| **Products** | Unfiltered aircraft data |
| **Status** | 🔄 Planned (requires API key) |

---

## Infrastructure Datasets

### EIA (Energy Information Administration)

| Attribute | Value |
|-----------|-------|
| **Provider** | US Department of Energy |
| **Protocol** | REST API, Downloads |
| **Products** | Oil fields, refineries, pipelines |
| **Coverage** | Global (major facilities) |
| **API Docs** | https://www.eia.gov/opendata/ |
| **Status** | ✅ Implemented |

### USGS (Mineral Resources)

| Attribute | Value |
|-----------|-------|
| **Provider** | US Geological Survey |
| **Protocol** | Downloads, WMS |
| **Products** | Mineral deposits, mining sites |
| **Coverage** | Global |
| **API Docs** | https://mrdata.usgs.gov/ |
| **Status** | 🔄 Planned |

### Global Power Plant Database

| Attribute | Value |
|-----------|-------|
| **Provider** | World Resources Institute |
| **Protocol** | CSV Download |
| **Products** | Power plant locations & capacity |
| **Coverage** | Global |
| **Source** | https://datasets.wri.org/dataset/globalpowerplantdatabase |
| **Status** | ✅ Implemented |

### OpenStreetMap

| Attribute | Value |
|-----------|-------|
| **Provider** | OSM Community |
| **Protocol** | Overpass API |
| **Products** | Infrastructure, roads, facilities |
| **Coverage** | Global |
| **Status** | ✅ Implemented |

---

## Geographic Reference

### Natural Earth

| Attribute | Value |
|-----------|-------|
| **Provider** | Natural Earth |
| **Products** | Boundaries, coastlines, features |
| **Scales** | 1:10m, 1:50m, 1:110m |
| **Status** | ✅ Implemented |

### GADM (Administrative Boundaries)

| Attribute | Value |
|-----------|-------|
| **Provider** | GADM |
| **Products** | Administrative boundaries |
| **Coverage** | Global |
| **Status** | ✅ Implemented |

---

## Data Quality Indicators

Each data source is rated on:

| Rating | Meaning |
|--------|---------|
| ⭐⭐⭐⭐⭐ | Authoritative, verified, high-frequency |
| ⭐⭐⭐⭐ | Reliable, some gaps, regular updates |
| ⭐⭐⭐ | Good coverage, occasional issues |
| ⭐⭐ | Limited coverage or update frequency |
| ⭐ | Supplementary, use with caution |

---

## Integration Status Legend

| Status | Meaning |
|--------|---------|
| ✅ Implemented | Full integration complete |
| 🔄 Planned | On roadmap, not yet started |
| ⚠️ Limited | Partial or restricted access |
| ❌ Blocked | Not feasible for legal/technical reasons |

---

## Adding New Sources

To propose a new data source:

1. Verify it is freely accessible
2. Confirm legal use permissions
3. Document the API/access method
4. Submit a PR with this document updated
5. Implement ingestion pipeline

All sources must comply with our [Ethics Policy](ethics.md).
