# Samanvay AI Implementation Plan
### AMD Cloud + Hugging Face Stack Migration
**Version:** 2.0 | **Date:** May 2026 | **Replaces:** AWS SageMaker AI Layer

---

## 1. Executive Summary

This document defines the AI implementation plan for Samanvay — a B2B SaaS platform for industrial machinery lifecycle management — migrated from AWS to AMD's cloud-based AI infrastructure. The core backend (APIs, databases, auth, storage) remains unchanged. Only the AI/ML layer is replaced.

The primary engineering directive: **build models that make decisions, not chat.** Every AI component in this plan produces an actionable output — a ranking, a risk score, a match, an anomaly flag, a maintenance schedule — not a conversation.

---

## 2. Stack Overview

### 2.1 What Changes (AI Layer)

| Old (AWS) | New (AMD) |
|---|---|
| Amazon SageMaker | AMD Instinct MI300X via AMD Cloud (ROCm) |
| SageMaker Endpoints | AMD Inference servers (vLLM on ROCm) |
| SageMaker Feature Store | Custom feature store on AMD block storage |
| Rekognition (if used) | Hugging Face `transformers` vision models |
| Comprehend | Hugging Face NLP models |
| Personalize | Custom collaborative filtering + HF embeddings |

### 2.2 What Stays the Same (Core Stack)

- **Database:** DynamoDB (transactional), S3 (documents), ElasticSearch (search)
- **Backend:** AWS Lambda, Step Functions, API Gateway, SNS/SQS
- **Auth:** AWS Cognito
- **CDN/Networking:** CloudFront, VPC
- **Mobile:** iOS / Android apps, same APIs

### 2.3 AMD AI Infrastructure

```
AMD Instinct MI300X GPUs (192 GB HBM3 per card)
├── ROCm 6.x runtime
├── PyTorch 2.x (ROCm build)
├── vLLM (ROCm fork) — for LLM inference
├── Hugging Face Transformers + Datasets + Hub
├── ONNX Runtime (ROCm EP) — for lightweight model serving
└── Triton Inference Server (ROCm) — production serving
```

---

## 3. AI Decision Models — Master Registry

These are the 7 core decision models. Each takes structured inputs and returns a **decision or score**, not text.

| # | Model Name | Decision Output | Trigger |
|---|---|---|---|
| M1 | Vendor Match Scorer | Ranked vendor list + compatibility score | Buyer posts requirement |
| M2 | Bid Evaluation Engine | Winning bid recommendation + risk flag | Tender deadline closes |
| M3 | Predictive Maintenance Classifier | Maintenance urgency: `[CRITICAL, HIGH, MEDIUM, LOW, OK]` | Sensor data ingestion or schedule check |
| M4 | Fraud & Anomaly Detector | `[FRAUD, SUSPICIOUS, CLEAN]` + reason code | Every transaction / review submit |
| M5 | Dynamic Pricing Advisor | Suggested price band `[min, target, max]` | Vendor updates listing |
| M6 | Procurement Risk Scorer | Risk score 0–100 + blocking flags | Order placement |
| M7 | Product Recommendation Ranker | Ordered product list with relevance scores | User browses / searches |

---

## 4. Model Specifications

### M1 — Vendor Match Scorer

**Purpose:** When a buyer posts a machinery requirement, rank all eligible vendors by compatibility — not just keyword match.

**Architecture:**
- Embed both buyer requirements and vendor profiles using `BAAI/bge-large-en-v1.5` (Hugging Face)
- Compute cosine similarity + weighted feature overlap (certifications, location, capacity, past performance)
- Re-rank using a fine-tuned cross-encoder: `cross-encoder/ms-marco-MiniLM-L-6-v2` adapted for industrial domain

**Inputs:**
```json
{
  "machine_type": "VMC 5-axis",
  "specs": { "table_size": "1000x500mm", "spindle_speed": "12000rpm" },
  "delivery_location": "Gujarat, IN",
  "budget_range": [2000000, 3500000],
  "required_certifications": ["ISO 9001", "CE"],
  "timeline_days": 45
}
```

**Output:**
```json
{
  "ranked_vendors": [
    { "vendor_id": "V-2341", "score": 0.94, "match_reasons": ["CE certified", "Gujarat hub", "3 past orders"], "risk_flag": null },
    { "vendor_id": "V-1102", "score": 0.81, "match_reasons": ["ISO 9001", "similar spec history"], "risk_flag": "delivery_delay_history" }
  ],
  "decision": "recommend_top_3",
  "confidence": 0.91
}
```

**Training Data:** Historical buyer-vendor match outcomes from platform transactions. Cold-start: use spec embedding similarity only.

**HF Models Used:**
- `BAAI/bge-large-en-v1.5` — dense retrieval
- `cross-encoder/ms-marco-MiniLM-L-6-v2` — re-ranking

---

### M2 — Bid Evaluation Engine

**Purpose:** When a tender closes, automatically evaluate all bids and recommend the winning bid with rationale. Replaces manual committee scoring.

**Architecture:**
- Tabular scoring model (LightGBM) trained on: price vs. budget, delivery timeline, vendor rating, spec compliance score, warranty terms, payment terms
- Spec compliance scored by a fine-tuned `sentence-transformers/all-mpnet-base-v2` comparing bid spec sheet vs. RFQ
- Final output: ranked bids + auto-generated evaluation summary

**Inputs:** All submitted bid documents (structured JSON fields extracted during bid submission)

**Output:**
```json
{
  "recommendation": {
    "winning_bid_id": "BID-9921",
    "composite_score": 87.4,
    "score_breakdown": {
      "price_competitiveness": 92,
      "spec_compliance": 88,
      "vendor_reliability": 85,
      "delivery_timeline": 79,
      "warranty_coverage": 91
    }
  },
  "disqualified_bids": [
    { "bid_id": "BID-9918", "reason": "spec_compliance_below_threshold", "score": 54 }
  ],
  "decision": "auto_recommend",
  "requires_human_review": false
}
```

**Flag `requires_human_review: true` when:** Score gap between top 2 bids < 5 points, or any fraud flag from M4.

---

### M3 — Predictive Maintenance Classifier

**Purpose:** Predict machine failure risk before it happens. Output is an actionable urgency level that directly triggers a maintenance work order.

**Architecture:**
- Time-series anomaly detection using a fine-tuned `PatchTST` (Hugging Face `time-series-transformers`) on sensor telemetry
- Classification head on top: maps anomaly signal → `[CRITICAL, HIGH, MEDIUM, LOW, OK]`
- Fallback rule engine for machines without IoT sensors: schedule-based LSTM trained on maintenance history

**Sensor Inputs (IoT):** vibration (Hz), temperature (°C), spindle load (%), oil pressure, cycle count

**Non-IoT Inputs:** last maintenance date, total runtime hours, reported issues, machine age

**Output:**
```json
{
  "machine_id": "MCH-4421",
  "urgency": "HIGH",
  "predicted_failure_type": "spindle_bearing_wear",
  "confidence": 0.88,
  "recommended_action": "schedule_maintenance_within_7_days",
  "auto_trigger": {
    "create_work_order": true,
    "notify_engineer": true,
    "parts_to_order": ["spindle_bearing_6204", "lubricant_ISO_VG_68"]
  },
  "next_evaluation": "2026-05-12"
}
```

**Decision Power:** `CRITICAL` urgency automatically raises emergency work order via Step Functions without human approval.

---

### M4 — Fraud & Anomaly Detector

**Purpose:** Detect fraudulent reviews, fake vendor profiles, bid collusion, and payment anomalies in real-time at transaction ingestion.

**Architecture:**
- Two parallel detectors:
  1. **Behavioral anomaly:** Isolation Forest on user activity features (login patterns, bid timing, review submission velocity)
  2. **Content fraud:** Fine-tuned `roberta-base` classifier (`cardiffnlp/twitter-roberta-base` adapted) on review text to detect fake/templated reviews
- Outputs merged by a lightweight meta-classifier

**Inputs:** Transaction metadata + optional text content

**Output:**
```json
{
  "entity_id": "REV-7743",
  "entity_type": "review",
  "verdict": "SUSPICIOUS",
  "confidence": 0.79,
  "signals": ["identical_phrasing_to_REV-7699", "account_age_2_days", "first_review_5_stars"],
  "action": "hold_for_moderation",
  "auto_suppress": false
}
```

**Verdict → Action mapping:**
- `FRAUD` (confidence > 0.90) → auto-suppress + suspend account + alert admin
- `SUSPICIOUS` → hold for moderation queue
- `CLEAN` → pass through

---

### M5 — Dynamic Pricing Advisor

**Purpose:** Advise vendors on optimal price bands for their listings based on market data, competitor pricing, and demand signals.

**Architecture:**
- Regression model (XGBoost) trained on: machine category, specs, vendor rating, competitor prices (ElasticSearch aggregations), demand index, geography
- Reinforcement learning layer (PPO via `stable-baselines3`) for long-term pricing strategy optimization
- Confidence intervals computed via quantile regression

**Output:**
```json
{
  "product_id": "PROD-3310",
  "current_price": 2750000,
  "recommended_band": {
    "min": 2600000,
    "target": 2850000,
    "max": 3100000
  },
  "demand_signal": "high",
  "competitor_avg": 2920000,
  "decision": "price_is_below_market",
  "suggested_action": "increase_listing_price_to_target"
}
```

---

### M6 — Procurement Risk Scorer

**Purpose:** Before an order is confirmed, compute a composite risk score covering vendor reliability, geopolitical delivery risk, spec-order mismatch, and financial exposure.

**Architecture:**
- Ensemble of rule engine + gradient boosted trees
- Features: vendor past delivery SLA adherence, order complexity score, payment terms, buyer creditworthiness, regional logistics risk index
- Outputs a 0–100 risk score + hard blocking flags

**Output:**
```json
{
  "order_id": "ORD-8821",
  "risk_score": 68,
  "risk_level": "MEDIUM_HIGH",
  "blocking_flags": [],
  "soft_warnings": ["vendor_has_2_late_deliveries_past_6_months", "spec_complexity_high"],
  "decision": "proceed_with_enhanced_monitoring",
  "recommended_sla_buffer_days": 7
}
```

**Hard blocks (auto-halt order):** `risk_score > 85` OR fraud flag from M4 on vendor.

---

### M7 — Product Recommendation Ranker

**Purpose:** Surface the most relevant machines to a buyer based on their profile, search history, and similar buyers' behavior — not just keyword matching.

**Architecture:**
- Two-tower retrieval model using `sentence-transformers/all-MiniLM-L6-v2` for product and user embeddings
- Collaborative filtering via matrix factorization on interaction history (views, comparisons, purchases)
- Final re-ranking by M6 risk score (deprioritize high-risk vendors) and sponsored slot logic

**Output:**
```json
{
  "user_id": "USR-2201",
  "context": "search:VMC 3-axis",
  "recommendations": [
    { "product_id": "PROD-1142", "relevance_score": 0.96, "reason": "matches_past_purchase_profile" },
    { "product_id": "PROD-2210", "relevance_score": 0.91, "reason": "top_rated_in_segment" },
    { "product_id": "PROD-0887", "relevance_score": 0.87, "reason": "similar_buyers_chose_this" }
  ],
  "diversity_applied": true
}
```

---

## 5. AMD Infrastructure Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Samanvay AI Cluster (AMD)                │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            Model Serving Layer                        │  │
│  │  Triton Inference Server (ROCm backend)               │  │
│  │  ├── M1: bge-large + cross-encoder  [2x MI300X]      │  │
│  │  ├── M2: LightGBM + mpnet           [1x MI300X]      │  │
│  │  ├── M3: PatchTST time-series       [2x MI300X]      │  │
│  │  ├── M4: RoBERTa + IsolationForest  [1x MI300X]      │  │
│  │  ├── M5: XGBoost + PPO RL           [1x MI300X]      │  │
│  │  ├── M6: GBT ensemble               [1x MI300X]      │  │
│  │  └── M7: Two-tower + MF ranker      [2x MI300X]      │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            Training & Fine-tuning Layer               │  │
│  │  PyTorch 2.x (ROCm) + HF Trainer                     │  │
│  │  AMD MI300X GPU Cluster (8-node)                      │  │
│  │  Hugging Face Hub (private org repo)                  │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            Feature & Data Layer                       │  │
│  │  Feature Store: Redis (real-time) + S3 (batch)       │  │
│  │  Vector Store: Qdrant (self-hosted on AMD block)      │  │
│  │  Stream Processing: Kafka → ROCm inference pipeline  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
              │ AI Decision API (REST/gRPC)
              ▼
┌──────────────────────────────────────────────────────────────┐
│              Existing AWS Backend (Unchanged)                │
│  Lambda · Step Functions · DynamoDB · S3 · API Gateway      │
│  Cognito · CloudFront · SNS/SQS · ElasticSearch             │
└──────────────────────────────────────────────────────────────┘
```

---

## 6. Implementation Phases

### Phase 1 — Infrastructure Setup (Weeks 1–3)

**Goal:** AMD GPU cluster operational, ROCm stack installed, CI/CD pipeline for models.

- Provision AMD Instinct MI300X nodes via AMD cloud portal
- Install ROCm 6.x, PyTorch ROCm build, CUDA-to-ROCm HIP compatibility layer
- Deploy Triton Inference Server (ROCm backend) in Kubernetes
- Set up Hugging Face private org + model registry (`samanvay/`)
- Configure Qdrant vector database cluster
- Kafka cluster for real-time feature streaming
- Redis feature store

**Deliverable:** Empty serving infrastructure, health-checked and load-tested.

---

### Phase 2 — Baseline Models (Weeks 4–8)

**Goal:** Deploy M1, M4, M7 using pre-trained HF models + minimal platform-specific fine-tuning.

**M1 (Vendor Match):**
- Index all vendor profiles into Qdrant using `bge-large-en-v1.5`
- Implement retrieval + cross-encoder re-ranking pipeline
- A/B test against existing ElasticSearch keyword matching

**M4 (Fraud Detection):**
- Deploy `roberta-base` fake review classifier (fine-tune on ~5k manually labeled reviews)
- Implement Isolation Forest on historical transaction behavioral features
- Connect to review submission Lambda via SNS event

**M7 (Product Recommender):**
- Build two-tower model using existing interaction logs (views, comparisons, orders)
- Deploy on Triton; connect to product search API response enrichment

**Deliverable:** 3 models live in production serving real traffic (shadow mode first, then active).

---

### Phase 3 — Decision-Critical Models (Weeks 9–14)

**Goal:** Deploy M2, M3, M6 — the models with direct business-process authority.

**M2 (Bid Evaluation):**
- Extract structured bid data from existing Digital Tendering module
- Fine-tune spec compliance scorer on historical RFQ–bid pairs
- Train LightGBM scoring model on 12 months of tender outcomes
- Integrate with Step Functions workflow: model decision triggers PO generation

**M3 (Predictive Maintenance):**
- Integrate IoT sensor data pipeline (Kafka → ROCm inference)
- Fine-tune PatchTST on historical machine telemetry + maintenance event labels
- Deploy fallback schedule-based LSTM for non-IoT machines
- Wire `CRITICAL` urgency to auto-trigger work order Lambda

**M6 (Procurement Risk):**
- Build feature pipeline from DynamoDB (vendor history, order data)
- Train GBT ensemble on order outcome labels (on-time, delayed, disputed, cancelled)
- Integrate risk score into Order Management System API; implement hard-block logic

**Deliverable:** End-to-end decision loops operational: bid close → AI evaluates → PO generated; sensor spike → AI flags → work order created; order submit → risk scored → proceed/block.

---

### Phase 4 — Pricing & Optimization (Weeks 15–18)

**Goal:** Deploy M5, close RL training loop, enable continuous learning.

**M5 (Dynamic Pricing):**
- Build competitor price aggregation from ElasticSearch market data
- Train XGBoost pricing regressor; deploy quantile regression for confidence bands
- Implement PPO RL agent for long-run pricing optimization (simulation environment first)
- Surface recommendations in vendor dashboard as non-blocking suggestions (Phase 4a) → enforce as guardrails (Phase 4b)

**Continuous Learning Pipeline:**
- Daily model retraining jobs triggered by new labeled data
- Automated model evaluation: if accuracy drops > 5% → rollback to previous checkpoint
- Human-in-the-loop review queue for low-confidence decisions (confidence < threshold)

**Deliverable:** All 7 models live and connected. Continuous retraining pipeline operational.

---

### Phase 5 — Hardening & Scale (Weeks 19–24)

- Load testing: 10,000 concurrent users, 1M+ daily inference requests
- Latency targets: M4 (fraud) < 100ms, M1/M7 (retrieval) < 300ms, M2/M3/M6 (batch) < 2s
- Model explainability: SHAP values for M2, M3, M6 decision audit logs
- Compliance: all model decisions logged to DynamoDB audit table with input hash, output, confidence, timestamp
- Bias auditing: quarterly fairness evaluation on vendor scoring across geography, company size
- Disaster recovery: model checkpoint replication across AMD regions

---

## 7. Hugging Face Models — Full Registry

| Model ID | Use Case | Size | Serving |
|---|---|---|---|
| `BAAI/bge-large-en-v1.5` | Vendor/product embeddings | 335M | Triton TensorRT |
| `cross-encoder/ms-marco-MiniLM-L-6-v2` | Bid & vendor re-ranking | 22M | Triton ONNX |
| `sentence-transformers/all-mpnet-base-v2` | Spec compliance scoring | 110M | Triton ONNX |
| `sentence-transformers/all-MiniLM-L6-v2` | Product two-tower retrieval | 22M | Triton ONNX |
| `cardiffnlp/twitter-roberta-base` | Fake review classification | 125M | Triton TRT |
| `huggingface/time-series-transformer` (PatchTST) | Sensor anomaly detection | 60M | Triton PyTorch |
| `samanvay/bid-evaluator-v1` *(custom fine-tune)* | Tender scoring | Fine-tuned | Triton |
| `samanvay/maintenance-classifier-v1` *(custom)* | Maintenance urgency | Fine-tuned | Triton |

All models hosted in private `samanvay/` org on Hugging Face Hub.

---

## 8. API Contract — AI Decision Service

All 7 models are exposed as a single internal AI Decision API, called by existing Lambda functions.

**Base URL:** `https://ai-internal.samanvay.com/v1/decide`

**Generic Request:**
```http
POST /v1/decide/{model_id}
Authorization: Bearer <internal-service-token>
Content-Type: application/json

{
  "request_id": "uuid",
  "context": { ... model-specific input ... },
  "options": {
    "confidence_threshold": 0.75,
    "return_explanation": true
  }
}
```

**Generic Response:**
```json
{
  "request_id": "uuid",
  "model_id": "M2",
  "decision": { ... model-specific output ... },
  "confidence": 0.91,
  "latency_ms": 187,
  "explanation": { "top_features": [...] },
  "fallback_used": false,
  "timestamp": "2026-05-05T10:22:11Z"
}
```

**Fallback behavior:** If AMD inference cluster is unreachable, each model has a deterministic rule-based fallback (e.g., M1 falls back to ElasticSearch BM25 ranking, M3 falls back to fixed maintenance schedule). This ensures the platform never blocks on AI unavailability.

---

## 9. Data & Privacy

- All model inputs/outputs logged to encrypted DynamoDB table (`samanvay-ai-audit`)
- PII fields (user names, emails) stripped before entering any model pipeline
- GDPR: user can request deletion of their behavioral data from feature store
- Model training data anonymized; no raw vendor bids used in cross-vendor models
- SOC 2 compliance: audit logs retained 7 years, access restricted to ML Ops role

---

## 10. Team & Ownership

| Area | Owner | Stack |
|---|---|---|
| AMD Infrastructure | DevOps / ML Ops | ROCm, Kubernetes, Triton |
| Model Development | ML Engineers | PyTorch, HF Transformers |
| Feature Engineering | Data Engineers | Kafka, Redis, DynamoDB streams |
| Model Integration | Backend Engineers | Lambda, Step Functions, REST APIs |
| Monitoring & Drift | ML Ops | CloudWatch + custom drift dashboard |

---

## 11. Risk Register

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| ROCm compatibility gap with HF models | Medium | High | Maintain HIP-patched model forks; test all models on ROCm before production |
| Cold-start: insufficient training data for M2/M3 | High | Medium | Use synthetic data generation + transfer learning from public industrial datasets |
| Model drift in dynamic pricing (M5) | Medium | Medium | Weekly automated drift detection; confidence-band widening as uncertainty signal |
| AI decision overrides business logic | Low | Critical | Hard-coded guardrails in Lambda layer; AI can recommend, Lambda enforces |
| AMD cluster downtime | Low | High | Rule-based fallbacks for all 7 models; SLA: AI layer 99.5% uptime |

---

## 12. Success Metrics (AI-Specific KPIs)

| Model | Metric | Target |
|---|---|---|
| M1 Vendor Match | Precision@3 | > 80% |
| M2 Bid Evaluation | Agreement with human committee | > 85% |
| M3 Maintenance | Recall on CRITICAL failures | > 92% |
| M4 Fraud Detection | Precision on FRAUD verdict | > 95% |
| M5 Pricing Advisor | Vendor adoption rate of recommendation | > 60% |
| M6 Procurement Risk | False positive rate (wrongly blocked orders) | < 3% |
| M7 Recommendation | Click-through rate uplift vs. baseline | > 25% |

---

*End of Implementation Plan — Samanvay AI v2.0 (AMD + Hugging Face)*
