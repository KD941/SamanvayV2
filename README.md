# 🏭 Samanvay — Industrial Intelligence Hub

> **B2B SaaS platform for industrial machinery lifecycle management**, powered by 7 AI decision models running on AMD Instinct™ MI300X GPUs with Hugging Face Transformers.

![Platform](https://img.shields.io/badge/Platform-B2B_SaaS-FF6B4A) ![AI](https://img.shields.io/badge/AI_Models-7_Active-4AEAFF) ![AMD](https://img.shields.io/badge/GPU-AMD_MI300X-green) ![Status](https://img.shields.io/badge/Status-Development-yellow)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [AI Models Registry](#-ai-models-registry)
- [Project Structure](#-project-structure)
- [API Reference](#-api-reference)
- [Frontend Routes](#-frontend-routes)
- [Environment Variables](#-environment-variables)
- [Quick Start](#-quick-start)
- [Deployment](#-deployment)
- [Team Workflow](#-team-workflow)

---

## 🎯 Overview

Samanvay is an event-driven, decoupled B2B platform that separates transactional processing from heavy AI computation:

- **Buyers** discover vendors, compare machines, manage tenders, and place orders
- **Vendors** manage catalogs, receive dynamic pricing advice, and bid on tenders
- **Admins** moderate flagged transactions and monitor AI model health
- **AI Layer** makes autonomous decisions: vendor matching, bid evaluation, fraud detection, pricing, risk scoring, maintenance prediction, and product recommendations

### Key Differentiator
Every AI model outputs **actionable decisions** (rankings, scores, flags) — not conversations. The backend enforces these decisions with hard-coded guardrails.

---

## 🏗 Architecture

```
┌──────────────────────────────────────────────────────────┐
│                    Client Tier                           │
│  Next.js 16 Web App (React 19 + Three.js + Framer)     │
│  Deployed on: AWS Amplify / S3 + CloudFront             │
└────────────────────────┬─────────────────────────────────┘
                         │ HTTPS (REST)
┌────────────────────────▼─────────────────────────────────┐
│               Backend API Tier                           │
│  Express.js (TypeScript) + Helmet + CORS + Rate Limiter │
│  Deployed on: AWS ECS / EC2                             │
│  Domains: Identity │ Catalog │ Tender │ Orders          │
└────────────────────────┬─────────────────────────────────┘
                         │ REST (Internal)
┌────────────────────────▼─────────────────────────────────┐
│            AI Inference Tier (AMD Cloud)                 │
│  Triton Inference Server (ROCm backend)                  │
│  ├── M1: bge-large + cross-encoder (Vendor Match)       │
│  ├── M2: LightGBM + mpnet (Bid Evaluation)              │
│  ├── M3: PatchTST (Predictive Maintenance)              │
│  ├── M4: RoBERTa + IsolationForest (Fraud Detection)   │
│  ├── M5: XGBoost + PPO RL (Dynamic Pricing)            │
│  ├── M6: GBT ensemble (Procurement Risk)                │
│  └── M7: Two-tower + MF (Recommendations)              │
│                                                          │
│  Hugging Face Hub (Private org: samanvay/)              │
│  AMD Instinct™ MI300X GPUs (192GB HBM3 per card)       │
└──────────────────────────────────────────────────────────┘
```

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **Next.js 16** | React framework (App Router) |
| **React 19** | UI library |
| **TypeScript 5** | Type safety |
| **Tailwind CSS 4** | Utility-first styling |
| **Framer Motion** | Animations & transitions |
| **React Three Fiber** | 3D machine visualization |
| **Lucide React** | Icon system |

### Backend
| Technology | Purpose |
|------------|---------|
| **Express.js 4** | HTTP server |
| **TypeScript 5** | Type safety |
| **Helmet** | Security headers |
| **CORS** | Cross-origin requests |
| **express-rate-limit** | API throttling |
| **Zod** | Request validation |
| **Winston** | Structured logging |
| **Axios** | HTTP client (AI calls) |
| **Swagger UI** | API documentation |

### AI / ML
| Technology | Purpose |
|------------|---------|
| **AMD Instinct MI300X** | GPU inference (ROCm 6.x) |
| **Triton Inference Server** | Model serving |
| **Hugging Face Transformers** | Pre-trained models |
| **PyTorch 2.x (ROCm)** | Training framework |
| **Qdrant** | Vector database |

### Infrastructure
| Technology | Purpose |
|------------|---------|
| **AWS ECS/EC2** | Backend hosting |
| **AWS Amplify / S3+CloudFront** | Frontend hosting |
| **AWS DynamoDB** | Primary database |
| **Docker** | Containerization |

---

## 🤖 AI Models Registry

| ID | Model Name | Decision Output | Trigger | Latency Target |
|----|-----------|-----------------|---------|----------------|
| **M1** | Vendor Match Scorer | Ranked vendor list + compatibility score | Buyer posts requirement | < 300ms |
| **M2** | Bid Evaluation Engine | Winning bid + score breakdown | Tender deadline closes | < 2s |
| **M3** | Predictive Maintenance | Urgency: CRITICAL/HIGH/MEDIUM/LOW/OK | Schedule check | < 2s |
| **M4** | Fraud & Anomaly Detector | Verdict: FRAUD/SUSPICIOUS/CLEAN | Every transaction | < 100ms |
| **M5** | Dynamic Pricing Advisor | Price band [min, target, max] | Vendor updates listing | < 500ms |
| **M6** | Procurement Risk Scorer | Risk score 0–100 + blocking flags | Order placement | < 500ms |
| **M7** | Product Recommender | Ordered product list + relevance scores | User browses | < 300ms |

### Fallback Behavior
If AMD cluster is unreachable, each model has a deterministic rule-based fallback:
- **M1** → ElasticSearch BM25 keyword matching
- **M4** → Accept but flag everything for manual review
- **M3** → Static schedule-based maintenance
- **M6** → Proceed with enhanced monitoring

---

## 📁 Project Structure

```
AMD_SAMANVAY/
├── requirements.md          # SRS & PRD
├── implementation_plan.md   # AMD AI implementation plan
├── design.md                # System architecture document
├── README.md                # This file
├── QUICK_SETUP.md           # Step-by-step setup guide
│
├── backend/
│   ├── .env.example         # Environment template
│   ├── Dockerfile           # Multi-stage production build
│   ├── docker-compose.yml   # Local dev with DynamoDB
│   ├── package.json
│   ├── tsconfig.json
│   ├── src/
│   │   ├── server.ts        # Entry point (port 3001)
│   │   ├── app.ts           # Express app configuration
│   │   ├── docs/
│   │   │   └── swagger.ts   # OpenAPI 3.0 specification
│   │   ├── modules/
│   │   │   ├── identity/    # Auth (login, register, profile)
│   │   │   ├── catalog/     # Machines, search, recommendations
│   │   │   ├── tender/      # Tenders, bids, AI evaluation
│   │   │   └── orders/      # Orders, telemetry, maintenance
│   │   └── shared/
│   │       ├── ai-client/   # AMD Triton + HuggingFace client
│   │       ├── middleware/   # Auth, security, validation, errors
│   │       └── utils/       # Logger
│   └── tests/
│       └── app.test.ts      # Integration tests
│
└── frontend/
    ├── .env.example          # Environment template
    ├── package.json
    ├── next.config.ts
    ├── tsconfig.json
    ├── src/
    │   ├── app/
    │   │   ├── layout.tsx    # Root layout with sidebar
    │   │   ├── globals.css   # Design system
    │   │   ├── page.tsx      # Landing page
    │   │   ├── catalog/      # Machine catalog
    │   │   ├── dashboard/    # Operations dashboard
    │   │   ├── tenders/      # Digital tendering
    │   │   ├── vendors/      # Vendor discovery
    │   │   └── maintenance/  # Predictive maintenance
    │   ├── components/
    │   │   ├── Sidebar.tsx   # Navigation sidebar
    │   │   └── ThreeMachine.tsx  # 3D visualization
    │   └── services/
    │       └── api.ts        # Typed API client
    └── public/
```

---

## 🔌 API Reference

**Base URL:** `http://localhost:3001` (dev) | `https://api.samanvay.com` (prod)

### Identity (`/v1/identity`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/login` | No | Login with email/password/role → JWT |
| POST | `/register` | No | Register new user |
| GET | `/profile` | Bearer | Get authenticated user profile |

### Catalog (`/v1/catalog`)
| Method | Endpoint | Auth | AI Model | Description |
|--------|----------|------|----------|-------------|
| GET | `/machines` | No | — | List/filter machines |
| GET | `/machines/:id` | No | — | Machine detail |
| POST | `/search` | No | **M1** | AI vendor matching |
| GET | `/recommendations` | Bearer | **M7** | AI product recommendations |
| GET | `/pricing/:productId` | Bearer | **M5** | Dynamic pricing bands |

### Tender (`/v1/tender`)
| Method | Endpoint | Auth | AI Model | Description |
|--------|----------|------|----------|-------------|
| GET | `/` | No | — | List tenders |
| GET | `/:id` | No | — | Tender detail with bids |
| POST | `/` | Bearer (BUYER/ADMIN) | — | Create tender |
| POST | `/:id/bids` | Bearer (VENDOR) | **M4** | Submit bid (fraud checked) |
| POST | `/:id/evaluate` | Bearer (BUYER/ADMIN) | **M2** | AI bid evaluation |

### Orders (`/v1/orders`)
| Method | Endpoint | Auth | AI Model | Description |
|--------|----------|------|----------|-------------|
| GET | `/` | Bearer | — | List buyer orders |
| POST | `/` | Bearer (BUYER) | **M6** | Place order (risk scored) |
| GET | `/telemetry/:machineId` | No | — | Sensor telemetry data |
| GET | `/maintenance/:machineId` | No | **M3** | Predictive maintenance |

### System
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api-docs` | Swagger UI |

---

## 🖥 Frontend Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing | Hero + AI capabilities + AMD branding |
| `/catalog` | Machine Catalog | Searchable grid wired to backend |
| `/dashboard` | Operations | Telemetry charts + alerts + model status |
| `/tenders` | Digital Tenders | Tender list with status filters |
| `/vendors` | Vendor Discovery | AI-ranked vendor matching (M1) |
| `/maintenance` | Maintenance | Predictive maintenance dashboard (M3) |

---

## 🔐 Environment Variables

### Backend (`.env`)
| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `development` |
| `PORT` | API port | `3001` |
| `ALLOWED_ORIGINS` | CORS origins | `http://localhost:3000` |
| `TRITON_INFERENCE_URL` | AMD Triton endpoint | `http://localhost:8001/v1/decide` |
| `HUGGINGFACE_API_URL` | HuggingFace API | `https://api-inference.huggingface.co/models` |
| `HUGGINGFACE_API_TOKEN` | HF API token | — |
| `AWS_REGION` | AWS region | `us-east-1` |
| `DYNAMODB_ENDPOINT` | DynamoDB URL | `http://localhost:8000` |
| `LOG_LEVEL` | Winston log level | `info` |

### Frontend (`.env`)
| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:3001/v1` |
| `NEXT_PUBLIC_APP_NAME` | App display name | `Samanvay Industrial Intelligence Hub` |
| `NEXT_PUBLIC_ENABLE_3D` | Toggle 3D viz | `true` |

---

## 🚀 Quick Start

See [QUICK_SETUP.md](./QUICK_SETUP.md) for the full deployment guide.

```bash
# 1. Backend
cd backend
cp .env.example .env
npm install
npm run dev         # → http://localhost:3001

# 2. Frontend (new terminal)
cd frontend
cp .env.example .env
npm install
npm run dev         # → http://localhost:3000
```

---

## ☁️ Deployment

Both services deploy independently on AWS:

| Service | AWS Target | Notes |
|---------|-----------|-------|
| **Backend** | ECS Fargate / EC2 | Docker containerized, port 3001 |
| **Frontend** | Amplify / S3 + CloudFront | Static export or SSR |
| **AI Layer** | AMD Cloud (separate infra) | Triton on MI300X, Hugging Face Hub |
| **Database** | DynamoDB | Managed, global tables |

---

## 👥 Team Workflow

### API-First Development
1. Define OpenAPI schema → approve with both leads
2. Frontend uses stubs (fallback data in `api.ts`) while backend builds
3. Backend uses AI model stubs while ML team trains models
4. CI/CD enforces backward compatibility

### Role-Based Access
| Token | Role | Capabilities |
|-------|------|-------------|
| `fake-buyer-token` | BUYER | Browse, order, create tenders |
| `fake-vendor-token` | VENDOR | Submit bids, manage catalog |
| `fake-admin-token` | ADMIN | Moderate, evaluate, full access |

---

## 📄 License

Proprietary — Samanvay Platform © 2026
