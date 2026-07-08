# ⚡ Samanvay — Quick Setup & Deployment Guide

> Complete guide to get the Samanvay platform running locally and deployed to AWS.

---

## 📋 Prerequisites

| Requirement | Version | Check Command |
|-------------|---------|---------------|
| **Node.js** | 20+ | `node --version` |
| **npm** | 10+ | `npm --version` |
| **Git** | 2.40+ | `git --version` |
| **Docker** (optional) | 24+ | `docker --version` |
| **AWS CLI** (for deploy) | 2.x | `aws --version` |

---

## 🏃 Local Development Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-org/AMD_SAMANVAY.git
cd AMD_SAMANVAY
```

### Step 2: Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env if needed (defaults work for local dev)

# Start development server
npm run dev
```

**Expected output:**
```
info: Server is running in development mode on port 3001
info: API Docs available at http://localhost:3001/api-docs
```

**Verify:** Open http://localhost:3001/health — should return `{"status":"ok","timestamp":"..."}`

### Step 3: Setup Frontend

```bash
# Open a new terminal
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Ensure NEXT_PUBLIC_API_URL=http://localhost:3001/v1

# Start development server
npm run dev
```

**Expected output:**
```
▲ Next.js 16.2.5
- Local: http://localhost:3000
```

**Verify:** Open http://localhost:3000 — the landing page should load with 3D visualization.

### Step 4: Verify Integration

Open the browser developer console (F12) and navigate:

| Page | URL | What to Check |
|------|-----|---------------|
| Landing | `http://localhost:3000` | 3D machine renders, stats animate |
| Catalog | `http://localhost:3000/catalog` | 6 machines load from backend |
| Dashboard | `http://localhost:3000/dashboard` | Telemetry charts render with data |
| Tenders | `http://localhost:3000/tenders` | 3 tenders display with bids |
| Vendors | `http://localhost:3000/vendors` | 4 AI-ranked vendors appear |
| Maintenance | `http://localhost:3000/maintenance` | M3 predictions for 5 machines |
| API Docs | `http://localhost:3001/api-docs` | Swagger UI loads |

**Quick API Test (curl):**
```bash
# Health check
curl http://localhost:3001/health

# Fetch machines (no auth required)
curl http://localhost:3001/v1/catalog/machines

# Login as buyer
curl -X POST http://localhost:3001/v1/identity/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","role":"BUYER"}'

# Place an order (with auth)
curl -X POST http://localhost:3001/v1/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer fake-buyer-token" \
  -d '{"machineId":"MCH-1001","quantity":1}'

# Get AI vendor matches
curl -X POST http://localhost:3001/v1/catalog/search \
  -H "Content-Type: application/json" \
  -d '{"machine_type":"VMC 5-axis"}'

# Get predictive maintenance
curl http://localhost:3001/v1/orders/maintenance/MCH-1001

# Get telemetry data
curl http://localhost:3001/v1/orders/telemetry/MCH-1001
```

---

## 🐳 Docker Setup (Optional)

For running backend with local DynamoDB:

```bash
cd backend

# Build and start containers
docker compose up --build

# This starts:
# - API on port 3001
# - DynamoDB Local on port 8000
```

Then start the frontend separately:
```bash
cd frontend
npm run dev
```

---

## ☁️ AWS Deployment

Both services are deployed **independently** on AWS.

### Backend Deployment (AWS ECS Fargate)

#### 1. Build Docker Image

```bash
cd backend

# Build production image
docker build -t samanvay-api .

# Tag for ECR
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com

docker tag samanvay-api:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/samanvay-api:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/samanvay-api:latest
```

#### 2. Create ECS Service

```bash
# Create cluster
aws ecs create-cluster --cluster-name samanvay-cluster

# Register task definition (create task-definition.json first)
aws ecs register-task-definition --cli-input-json file://task-definition.json

# Create service
aws ecs create-service \
  --cluster samanvay-cluster \
  --service-name samanvay-api \
  --task-definition samanvay-api \
  --desired-count 2 \
  --launch-type FARGATE
```

#### 3. Environment Variables for Production

```env
NODE_ENV=production
PORT=3001
ALLOWED_ORIGINS=https://samanvay.com,https://www.samanvay.com
TRITON_INFERENCE_URL=https://ai-internal.samanvay.com/v1/decide
HUGGINGFACE_API_URL=https://api-inference.huggingface.co/models
HUGGINGFACE_API_TOKEN=hf_your_production_token
AWS_REGION=us-east-1
LOG_LEVEL=warn
```

### Frontend Deployment (AWS Amplify)

#### Option A: AWS Amplify (Recommended)

```bash
cd frontend

# Install Amplify CLI
npm install -g @aws-amplify/cli

# Initialize Amplify project
amplify init

# Add hosting
amplify add hosting
# Select: Hosting with Amplify Console → Continuous deployment

# Deploy
amplify publish
```

#### Option B: S3 + CloudFront (Static Export)

```bash
cd frontend

# Build static export
npm run build

# Sync to S3
aws s3 sync .next/static s3://samanvay-frontend/ --delete

# Create CloudFront distribution pointing to S3 bucket
```

#### Frontend Production Env

```env
NEXT_PUBLIC_API_URL=https://api.samanvay.com/v1
NEXT_PUBLIC_APP_NAME=Samanvay Industrial Intelligence Hub
NEXT_PUBLIC_ENABLE_3D=true
```

---

## 🤖 AMD Cloud + Hugging Face Integration

### Connecting Hugging Face to AMD Cloud

1. **Create private org on Hugging Face Hub:** `samanvay/`
2. **Upload fine-tuned models** to the private org
3. **Configure AMD Triton** to pull models from HF Hub:

```yaml
# Triton model config example
model_repository:
  - name: "vendor-match-scorer"
    platform: "onnxruntime_onnx"
    default_model_filename: "model.onnx"
    source: "huggingface://samanvay/vendor-match-v1"
```

4. **Set environment variables:**
```env
TRITON_INFERENCE_URL=https://<amd-cluster-ip>:8001/v1/decide
HUGGINGFACE_API_TOKEN=hf_your_token
```

### Model Serving Architecture

```
Hugging Face Hub (samanvay/ org)
    │ Pull models
    ▼
AMD Instinct MI300X Cluster
    │ ROCm 6.x + Triton Inference Server
    │ Serve via REST/gRPC
    ▼
Samanvay Backend (AWS)
    │ amd-triton.ts client
    │ Circuit breaker + fallbacks
    ▼
Frontend Dashboard
```

---

## 🔧 Troubleshooting

### Common Issues

| Problem | Solution |
|---------|----------|
| **CORS errors in browser** | Ensure `ALLOWED_ORIGINS` in backend `.env` includes frontend URL |
| **Frontend shows fallback data** | Check backend is running on port 3001 and `NEXT_PUBLIC_API_URL` is correct |
| **Backend port conflict** | Backend defaults to 3001 (not 3000) to avoid Next.js conflict |
| **3D visualization not loading** | Set `NEXT_PUBLIC_ENABLE_3D=true` in frontend `.env` |
| **Docker build fails** | Ensure Node.js 20+ and clean `node_modules` before building |
| **Rate limit hit (429)** | Backend limits to 100 requests per 15 minutes per IP |

### Useful Commands

```bash
# Backend
npm run dev          # Start with hot reload
npm run build        # Compile TypeScript
npm start            # Run compiled JS
npm test             # Run Jest tests

# Frontend
npm run dev          # Start Next.js dev server
npm run build        # Production build
npm start            # Serve production build
npm run lint         # ESLint check
```

---

## 🧪 Testing

### Backend Tests

```bash
cd backend
npm test
```

Tests verify:
- Health check endpoint returns 200
- Security headers (Helmet) are applied
- Unauthenticated access is blocked

### Manual API Testing

Use the Swagger UI at http://localhost:3001/api-docs or import the OpenAPI spec into Postman.

**Test Tokens:**
| Token | Role |
|-------|------|
| `fake-buyer-token` | BUYER |
| `fake-vendor-token` | VENDOR |
| `fake-admin-token` | ADMIN |

---

## 📊 Development vs Production

| Feature | Development | Production |
|---------|------------|------------|
| AI Models | Stub responses (in-memory) | Live AMD Triton inference |
| Database | In-memory / Local DynamoDB | AWS DynamoDB (managed) |
| Auth | Fake JWT tokens | AWS Cognito with MFA |
| CORS | `localhost:3000` | `samanvay.com` domains |
| Logging | `info` level, console | `warn` level, CloudWatch |
| Rate Limit | 100/15min | Higher limits via API Gateway |

---

*Last updated: May 2026 — Samanvay v1.0*
