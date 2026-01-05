# 🛰️ OpenSatIntel

**Open-Source Satellite Intelligence Platform**

A production-grade, modular web platform for aggregating open satellite, aviation, maritime, and infrastructure data to generate region-based intelligence dashboards and reports.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python-3.11+-green)](https://www.python.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)

---

## 🎯 Project Vision

OpenSatIntel democratizes access to geospatial intelligence by aggregating **free, open, and legal** data sources into a unified analysis platform. Our mission is to provide researchers, journalists, NGOs, and analysts with professional-grade tools for understanding our changing world.

### First Target Region: Venezuela
- Infrastructure monitoring (oil, refineries, pipelines)
- Energy sector analysis
- Maritime logistics tracking
- Aviation activity monitoring
- Satellite overpass prediction

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                        Frontend (Next.js)                           │
│    ┌──────────┐  ┌──────────────┐  ┌────────────┐  ┌─────────────┐  │
│    │ CesiumJS │  │ MapLibre GL  │  │ Dashboard  │  │   Reports   │  │
│    │ 3D Globe │  │   2D Maps    │  │  Widgets   │  │   Viewer    │  │
│    └──────────┘  └──────────────┘  └────────────┘  └─────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                     Backend API (Node.js)                           │
│    ┌──────────────┐  ┌────────────────┐  ┌────────────────────────┐ │
│    │ Region APIs  │  │ Layer Services │  │ Report Generation      │ │
│    │ /venezuela   │  │ /satellite     │  │ Infrastructure Reports │ │
│    │ /[region]    │  │ /maritime      │  │ Energy Analysis        │ │
│    └──────────────┘  └────────────────┘  └────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                  Geoprocessing (Python FastAPI)                     │
│    ┌──────────────┐  ┌────────────────┐  ┌────────────────────────┐ │
│    │  Ingestion   │  │    Analysis    │  │   Change Detection     │ │
│    │  Sentinel-2  │  │ Infrastructure │  │   Temporal Analysis    │ │
│    │  Landsat     │  │  Night Lights  │  │   Spectral Changes     │ │
│    │  NASA GIBS   │  │   Shipping     │  │                        │ │
│    └──────────────┘  └────────────────┘  └────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         Data Layer                                  │
│    ┌──────────────────┐  ┌─────────────┐  ┌──────────────────────┐  │
│    │ PostgreSQL       │  │    Redis    │  │  GeoJSON Configs     │  │
│    │ + PostGIS        │  │   Cache     │  │  Region Definitions  │  │
│    └──────────────────┘  └─────────────┘  └──────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Sources

All data sources are **free, open, and legal**:

| Category | Source | Type | Update Frequency |
|----------|--------|------|------------------|
| **Satellite Imagery** | NASA GIBS | WMTS Tiles | Daily |
| | Sentinel-2 (ESA) | Optical | 5 days |
| | Landsat 8/9 | Optical | 16 days |
| | MODIS/VIIRS | Thermal | Daily |
| **Space Objects** | CelesTrak | TLE Data | Daily |
| **Maritime** | NOAA AIS | Ship Positions | Historical |
| **Aviation** | OpenSky Network | ADS-B | Real-time* |
| **Infrastructure** | EIA, USGS | Datasets | Varies |

*Rate-limited for free tier

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- Docker & Docker Compose
- PostgreSQL 15+ with PostGIS

### Development Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/opensatintel.git
cd opensatintel

# Copy environment template
cp .env.example .env

# Start all services with Docker
docker-compose up -d

# Or run services individually:

# Frontend
cd frontend
npm install
npm run dev

# Backend
cd backend
npm install
npm run dev

# Geoprocessing
cd geoprocessing
pip install -r requirements.txt
uvicorn main:app --reload
```

### Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **Geoprocessing API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

---

## 📁 Repository Structure

```
opensatintel/
├── frontend/                 # Next.js web application
│   ├── app/                  # App router pages
│   ├── components/           # Reusable UI components
│   ├── maps/                 # Map configuration
│   ├── regions/              # Region-specific modules
│   │   └── venezuela/        # Venezuela analyzer UI
│   └── reports/              # Report components
│
├── backend/                  # Node.js API gateway
│   ├── src/
│   │   ├── routes/           # API endpoints
│   │   ├── regions/          # Region analyzers
│   │   ├── services/         # Data services
│   │   ├── workers/          # Background jobs
│   │   ├── reports/          # Report engine
│   │   └── config/           # Configuration
│
├── geoprocessing/            # Python geospatial services
│   ├── ingestion/            # Data ingestion pipelines
│   ├── analysis/             # Analysis modules
│   ├── change_detection/     # Change detection
│   └── thermal/              # Thermal analysis
│
├── data/                     # Data schemas and seeds
│   ├── schemas/              # PostgreSQL migrations
│   ├── seeds/                # Seed data
│   └── regions/              # Region GeoJSON configs
│
├── docs/                     # Documentation
├── scripts/                  # Utility scripts
└── docker/                   # Docker configurations
```

---

## 🗺️ Venezuela Region Analyzer

The Venezuela module provides comprehensive infrastructure monitoring:

### Infrastructure Layers
- **Oil Fields**: Major extraction sites (Orinoco Belt, Lake Maracaibo)
- **Refineries**: PDVSA facility locations
- **Pipelines**: Oil and gas pipeline networks
- **Ports**: Maritime terminals and export facilities
- **Power Plants**: Electricity generation infrastructure
- **Mining Zones**: Gold and mineral extraction areas

### Dynamic Layers
- **Ship Tracking**: AIS vessel positions
- **Aircraft Tracking**: ADS-B flight data
- **Satellite Overpasses**: Predicted observation windows

See [docs/architecture.md](docs/architecture.md) for detailed specifications.

---

## 📋 Development Roadmap

### Phase 1: Skeleton Architecture ✅
- [x] Repository structure
- [x] Core interfaces and types
- [x] Region analyzer framework
- [x] Venezuela configuration

### Phase 2: Data Integration (Current)
- [ ] NASA GIBS tile integration
- [ ] Sentinel-2 API connection
- [ ] CelesTrak TLE parsing
- [ ] Historical AIS data pipeline

### Phase 3: Analysis Features
- [ ] Infrastructure detection
- [ ] Night-light energy analysis
- [ ] Change detection algorithms
- [ ] Anomaly detection

### Phase 4: Reporting
- [ ] Automated report generation
- [ ] PDF export pipeline
- [ ] Timestamped intelligence briefs

### Phase 5: Expansion
- [ ] Additional region analyzers
- [ ] Multi-region comparison
- [ ] API access for developers

---

## ⚖️ Ethical Use Policy

This platform is designed for **legitimate research, journalism, and humanitarian purposes only**.

### Prohibited Uses
- ❌ Real-time military targeting
- ❌ Surveillance of individuals
- ❌ Intent or predictive analysis for harm
- ❌ Classified or restricted data integration

### Required Practices
- ✅ All data must be timestamped
- ✅ Sources must be cited
- ✅ Uncertainty must be acknowledged
- ✅ Analysis must be reproducible

See [docs/ethics.md](docs/ethics.md) for complete policy.

---

## 📜 Legal Disclaimer

**OpenSatIntel is an Open-Source Intelligence (OSINT) platform.**

- All data sources are publicly available and legally accessible
- This software does not access classified, private, or restricted information
- Users are responsible for ensuring their use complies with applicable laws
- Analysis results are for informational purposes only
- No warranty is provided regarding accuracy or completeness

This project is released under the [MIT License](LICENSE).

---

## 🤝 Contributing

We welcome contributions! Please read our contributing guidelines before submitting PRs.

### Development Guidelines
1. Follow TypeScript/Python best practices
2. Maintain test coverage
3. Document all public APIs
4. Follow the code of conduct

---

## 📞 Contact

- **Issues**: GitHub Issues
- **Discussions**: GitHub Discussions
- **Security**: security@opensatintel.org

---

<p align="center">
  <strong>Built for transparency. Designed for research. Open to all.</strong>
</p>
