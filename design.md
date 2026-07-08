# Samanvay B2B SaaS Platform
## System Architecture & Design Document (SADD)

**Project:** Samanvay Core Platform & AMD AI Integration
**Version:** 1.0
**Status:** DRAFT
**Focus:** Frontend, Mobile, Backend, & AI Integration Architecture

---

## 1. Architectural Principles

### 1.1 Domain-Driven Design (DDD)
The Samanvay platform adopts Domain-Driven Design to ensure clear service boundaries. The system is divided into bounded contexts: `Identity`, `Catalog`, `Tender/Bidding`, `Orders`, and `Maintenance`. Each domain owns its own data model and exposes clear APIs, allowing independent teams to develop, test, and deploy features in isolation.

### 1.2 Event-Driven Choreography
To maximize resilience and scalability, the backend relies heavily on event-driven choreography rather than tight orchestration. State changes (e.g., a Tender closing) emit events to AWS EventBridge or SNS, which asynchronously trigger downstream processes (like AI Evaluation and Notification routing) without blocking the main transactional flows.

### 1.3 AI Model Offloading
The core transactional backend (AWS Serverless) strictly delegates cognitive decisions to the dedicated AMD AI Inference Cluster. The AI layer is stateless, computationally heavy, and isolated. The backend acts as a proxy, handling caching, rate limiting, and rule-based fallbacks to protect the user experience during AI latency spikes.

---

## 2. System Context & Top-Level Architecture

The architecture consists of four distinct tiers:

1. **Client Tier:** React Web Dashboards (Buyer, Vendor, Admin) and React Native Mobile Apps (Field Engineers).
2. **Gateway & API Tier:** AWS API Gateway acting as the central entry point, enforcing Cognito authentication, request throttling, and routing.
3. **Transactional Backend Tier:** AWS Lambda functions implementing business logic, orchestrating workflows via AWS Step Functions, and storing data in DynamoDB/ElasticSearch.
4. **AI Inference Tier:** A self-managed Kubernetes cluster running on AMD Instinct MI300X GPUs, utilizing Triton Inference Server to host 7 specialized Hugging Face models.

---

## 3. Frontend Architecture (Web & Mobile)

### 3.1 Monorepo Structure & Tooling
The frontend codebase uses **Nx Workspace** to enforce code sharing and strict boundary rules between applications and libraries.
* `apps/buyer-web` (React/Next.js)
* `apps/vendor-web` (React/Next.js)
* `apps/admin-web` (React/Vite)
* `apps/field-mobile` (React Native / Expo)
* `libs/ui-components` (Shared Design System using TailwindCSS and Radix UI)
* `libs/api-contracts` (Shared generated TypeScript types from OpenAPI)

### 3.2 State Management & Data Fetching
* **Server State:** **TanStack Query (React Query)** is the standard for data fetching. It provides automatic caching, background refetching, and pagination, reducing boilerplate significantly.
* **Client State:** Minimal client state managed via **Zustand** (e.g., UI toggles, user session caching). Context API is restricted to avoid unnecessary re-renders.

### 3.3 Micro-Frontend (MFE) Routing
For web dashboards, Next.js App Router is utilized. Distinct domains (e.g., `/tenders`, `/catalog`) are architected as independent route groups that can be code-split efficiently.

### 3.4 API Mocking Strategy
Frontend developers must not be blocked by backend delivery. **Mock Service Worker (MSW)** is implemented at the network level in local environments to intercept requests and return deterministic mock payloads matching the approved OpenAPI schemas.

---

## 4. Backend Architecture (AWS Serverless)

### 4.1 Compute Layer (AWS Lambda)
* **Framework:** AWS Serverless Application Model (SAM).
* **Runtimes:** High-throughput read APIs utilize **Go** for minimal cold starts. Complex orchestrations and AI-proxy APIs utilize **Node.js/TypeScript** for ecosystem alignment.
* **Controller Pattern:** Lambdas are kept thin ("Thin Handlers"). Logic is pushed down into shared domain modules to maximize testability without deploying to the cloud.

### 4.2 Data Storage Layer
* **Primary Database:** **DynamoDB** using a Single-Table Design pattern for ultra-low latency CRUD operations on Users, Orders, and Tenders.
* **Search Database:** **ElasticSearch (OpenSearch)** for complex queries and text search (e.g., catalog filtering). Data is synced from DynamoDB via DynamoDB Streams.
* **Blob Storage:** **Amazon S3** for PDFs, machinery manuals, and bid spec sheets.

### 4.3 Asynchronous Workflows (Step Functions)
Complex, multi-step processes are managed by AWS Step Functions to maintain state externally.
* **Example - Bid Evaluation:** `Draft` -> `Published` -> `Closed` -> `Trigger AI (M2)` -> `Wait for AI Callback` -> `Award Winner` -> `Notify Parties`.

### 4.4 High-Throughput IoT Pipeline
To handle real-time sensor data without overwhelming API Gateway:
* Mobile apps and IoT gateways publish MQTT messages directly to **AWS IoT Core**.
* Rules engine routes messages to **Amazon SQS** queues.
* Dedicated batch Lambdas process the SQS queues and stream anomalies to the AMD AI layer (M3) for Predictive Maintenance scoring.

---

## 5. AI Integration Architecture (AMD Triton)

### 5.1 Network Topology
* The AMD AI Cluster operates in an independent VPC. 
* Connectivity between the AWS Backend VPC and the AMD VPC is established securely via **AWS PrivateLink** (or Site-to-Site VPN), ensuring no model inference traffic traverses the public internet.

### 5.2 Synchronous vs. Asynchronous Model Calls
* **Synchronous Proxy (M1, M4, M7):** These models directly impact the UI loading flow (e.g., search results, immediate fraud blocks). Lambda calls the Triton endpoint via HTTP/gRPC with a strict 500ms timeout.
* **Asynchronous Webhooks (M2, M3, M6):** These models require heavy compute (e.g., batch bid evaluation). Step functions send an event payload to the AMD cluster and immediately exit. Once inference completes, the AI layer triggers an AWS API Gateway webhook to resume the Step Function.

### 5.3 Fallbacks & Circuit Breakers
If the AMD cluster is unresponsive:
* **Circuit Breaker:** The backend transitions to an "open" state, routing requests to deterministic rules.
* **Fallbacks:** 
  * M1 (Vendor Match) falls back to ElasticSearch BM25 keyword matching.
  * M4 (Fraud) allows transactions through but flags them all for manual Admin review.
  * M3 (Maintenance) relies on static timeline/date-based scheduling.

---

## 6. Security & Compliance Architecture

### 6.1 Authentication & Authorization
* **Identity Provider:** AWS Cognito with distinct User Pools for Buyers/Vendors vs. Internal Admins.
* **RBAC:** Scopes and groups are encoded in JWT claims. API Gateway Custom Authorizers validate the JWT signature and reject unauthorized requests at the edge.

### 6.2 Data Masking & Privacy (GDPR/SOC 2)
* **PII Redaction:** Before any payload is dispatched to the AMD AI Inference layer, an intermediary sanitization layer strips all names, emails, and direct contact identifiers.
* **Encryption:** DynamoDB tables use AWS KMS Customer Managed Keys (CMK). In-transit traffic enforces TLS 1.2 minimum, preferring TLS 1.3.

---

## 7. Observability & CI/CD

### 7.1 Distributed Tracing
* **AWS X-Ray / OpenTelemetry** is utilized to trace requests end-to-end. A single `TraceId` generated at the frontend passes through API Gateway, Lambda, and into the AMD Triton Inference server to correlate performance bottlenecks.

### 7.2 AI Audit Logging
* A dedicated DynamoDB table (`samanvay-ai-audit`) asynchronously records all interactions with the AI models.
* **Schema:** `TraceId`, `Timestamp`, `Model_ID`, `Sanitized_Inputs`, `Raw_Outputs`, `Confidence_Score`, `Latency`.
* This data is used by ML Ops for continuous training loops and model drift detection.

### 7.3 Infrastructure as Code (IaC)
* The entire AWS architecture is defined using **AWS CDK (TypeScript)**.
* Environments (`dev`, `staging`, `prod`) are provisioned dynamically. Pull Requests generate isolated ephemeral stacks for integration testing.
