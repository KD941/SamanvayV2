# Samanvay B2B SaaS Platform
## Software Requirements Specification (SRS) & Product Requirements Document (PRD)

**Project:** Samanvay Core Platform & AMD AI Integration
**Version:** 1.0
**Status:** DRAFT
**Focus:** Frontend & Backend Team Collaboration

---

## 1. Introduction

### 1.1 Purpose
This document defines the comprehensive software requirements for the Samanvay platform—a B2B SaaS application designed for industrial machinery lifecycle management. It outlines the functional and non-functional requirements required to support parallel development by multiple specialized teams (Frontend, Mobile, Core Backend, and ML Ops), particularly focusing on integrating the existing AWS serverless backend with the new AMD Instinct MI300X AI inference layer.

### 1.2 Scope
The scope encompasses:
- **Frontend Interfaces:** Web dashboards for Buyers, Vendors, and Platform Admins, plus iOS/Android applications for on-site monitoring and maintenance.
- **Backend Services:** AWS-based APIs managing core CRUD, workflows (tendering, order management), and data streaming (IoT ingestion).
- **AI Integration:** Strictly defined boundaries and contracts where the core backend orchestrates calls to the 7 AMD-hosted AI decision models (M1 through M7).
- **Out of Scope:** The internal workings of the AI models (covered in the AI Implementation Plan) and modifications to the foundational AWS data stores (DynamoDB schema migrations are restricted).

---

## 2. Overall Description

### 2.1 Product Perspective
Samanvay operates as an event-driven, decoupled system. The architecture separates the transactional processing layer (AWS Lambda, DynamoDB, Step Functions) from the heavy computational AI layer (AMD ROCm, Triton Inference Server). The frontend consumes these capabilities via aggregated GraphQL or REST APIs provided by API Gateway.

### 2.2 User Characteristics (Personas)
1. **The Procurement Manager (Buyer):** Needs high-efficiency tools to discover compatible vendors, automate tender evaluations, and monitor the delivery/risk profile of placed orders. Time-sensitive and relies on dashboards for critical alerts.
2. **The Industrial Vendor (Supplier):** Manages vast catalogs of machinery. Requires competitive insights (pricing bands) and a streamlined bidding process. Needs clear communication on risk flags.
3. **The Maintenance Engineer (Field Worker):** Uses mobile applications. Requires real-time alerts on machinery health, offline capability for factory floors, and automated parts-ordering workflows.
4. **Platform Administrator:** Responsible for moderating flagged fraud transactions, monitoring system health, and managing AI model fallback overrides.

### 2.3 Operating Environment
- **Web Frontend:** Modern evergreen browsers (Chrome, Edge, Firefox, Safari). Must support responsive layouts from 1024px to 4K resolutions.
- **Mobile Frontend:** iOS 15+ and Android 12+. Must support intermittent connectivity.
- **Backend:** AWS Serverless environment (Lambda running Node.js/Python or Go).

---

## 3. Parallel Development & Team Workflows (CRITICAL)

To ensure that 3+ development teams can work simultaneously without blocking each other, the following strict workflow requirements apply:

### 3.1 API-First Strategy
- **Requirement:** No backend code or frontend integration code may be written until the OpenAPI 3.0 (or GraphQL) schema for that specific feature is defined and approved by both leads.
- **Contract Enforcement:** The CI/CD pipeline must enforce backwards compatibility on the API contracts. Breaking changes require a version bump (e.g., `/v1/` to `/v2/`).

### 3.2 Mocking and Stubbing
- **Requirement:** Frontend teams must not wait for backend endpoints to be deployed. They will use Mock Service Worker (MSW) or equivalent to intercept requests and return deterministic mock data based on the OpenAPI spec.
- **Backend Stubs:** Backend teams must build stubs for the AMD AI layer (which may still be training) that return fixed JSON responses imitating the models (e.g., returning fixed M6 risk scores).

### 3.3 Modularization & Bounded Contexts
- **Requirement:** The application must be split into logical domains: `Auth`, `Catalog`, `Tender`, `Orders`, and `IoT`. 
- **Frontend Isolation:** Use a Monorepo. Features should be isolated into domain-specific packages that are composed together at the routing layer. 

### 3.4 Feature Toggling
- **Requirement:** All new features must be wrapped in a Feature Flag system (e.g., AWS AppConfig or LaunchDarkly). This allows teams to continuously merge code into the `main` branch (trunk-based development) without deploying unfinished UI or API logic to production users.

---

## 4. Functional Requirements (FRs)

### 4.1 Domain: Identity & Access Management
* **FR-IAM.1:** The system shall authenticate users via AWS Cognito, supporting MFA for all Admin and Buyer accounts.
* **FR-IAM.2:** The frontend must interpret JWT claims to enforce Role-Based Access Control (RBAC) at the route and component level.
* **FR-IAM.3:** Backend services must validate JWTs on every request via API Gateway authorizers.

### 4.2 Domain: Vendor Discovery & Catalog (Integrates with M1 & M7)
* **FR-CAT.1:** Buyers shall be able to post structured machinery requirements.
* **FR-CAT.2:** The backend must trigger the **Vendor Match Scorer (M1)** and return a ranked list of vendors to the frontend within 500ms.
* **FR-CAT.3:** The frontend must display AI reasoning (e.g., "CE Certified", "Gujarat Hub") alongside matched vendors.
* **FR-CAT.4:** The user dashboard must request and display personalized product recommendations from the **Product Recommendation Ranker (M7)** using infinite scroll pagination.

### 4.3 Domain: Digital Tendering (Integrates with M2)
* **FR-TEN.1:** Vendors shall be able to submit bids against an open RFQ through a structured web form.
* **FR-TEN.2:** The system must restrict bid modifications after the RFQ deadline.
* **FR-TEN.3:** Upon RFQ closure, an AWS Step Function must asynchronously invoke the **Bid Evaluation Engine (M2)**.
* **FR-TEN.4:** The frontend must dynamically update the RFQ status via WebSockets/SSE when the AI evaluation is complete, displaying the recommended winning bid and composite score breakdown.
* **FR-TEN.5:** The system must flag bids requiring human review if the score gap is < 5 points.

### 4.4 Domain: Predictive Maintenance (Integrates with M3)
* **FR-MNT.1:** The backend must expose high-throughput endpoints to accept streaming IoT sensor telemetry (Kafka/SQS ingestion).
* **FR-MNT.2:** The frontend (Web and Mobile) must visualize real-time telemetry alongside the **Predictive Maintenance Classifier (M3)** urgency score.
* **FR-MNT.3:** If a `CRITICAL` urgency is detected by the AI, the backend must autonomously generate a work order and push a notification to the mobile app without human intervention.

### 4.5 Domain: Trust & Moderation (Integrates with M4)
* **FR-MOD.1:** Every vendor review submission and transaction payload must be synchronously scanned by the **Fraud & Anomaly Detector (M4)**.
* **FR-MOD.2:** If the confidence score is `FRAUD` (>0.90), the backend must hard-block the submission and return a generic error to the frontend (to prevent probing).
* **FR-MOD.3:** If `SUSPICIOUS`, the system must accept the submission but flag it in the Admin Dashboard for manual moderation.

### 4.6 Domain: Pricing & Market Insights (Integrates with M5)
* **FR-PRC.1:** Vendors viewing their catalog shall see dynamic pricing recommendations generated by the **Dynamic Pricing Advisor (M5)**.
* **FR-PRC.2:** The UI must visually display the `[min, target, max]` price bands overlaid on current market competitors.
* **FR-PRC.3:** Vendors must be able to accept the "target" price with a single click, instantly updating the DynamoDB catalog via a patch API.

### 4.7 Domain: Order Management (Integrates with M6)
* **FR-ORD.1:** When a Buyer initiates an order, the system must invoke the **Procurement Risk Scorer (M6)**.
* **FR-ORD.2:** The frontend checkout flow must handle a loading state while risk scoring executes.
* **FR-ORD.3:** If risk score > 85, the backend must halt the order and the frontend must display the specific `blocking_flags` and `soft_warnings` to the user for remediation.

---

## 5. Non-Functional Requirements (NFRs)

### 5.1 Performance Requirements
* **NFR-P1 (Web Vitals):** The frontend application must achieve a Largest Contentful Paint (LCP) of < 2.5 seconds on standard broadband connections.
* **NFR-P2 (API Latency):** Core CRUD API responses must be < 200ms (P95).
* **NFR-P3 (AI Integration Latency):** Synchronous AI proxy calls (M1, M4, M7) must complete in < 500ms (P95). Asynchronous calls (M2, M3, M6) must return an accepted 202 status in < 100ms.

### 5.2 Security & Compliance
* **NFR-S1 (Data Privacy):** All PII (Personally Identifiable Information) must be redacted or hashed at the backend layer before any payload is sent to the AMD AI Inference cluster.
* **NFR-S2 (Compliance):** The system must maintain SOC 2 Type II compliance. All AI decisions, including inputs, outputs, and confidence scores, must be logged to an immutable DynamoDB audit table.
* **NFR-S3 (Encryption):** All data must be encrypted in transit (TLS 1.3) and at rest (AES-256 via AWS KMS).

### 5.3 Reliability & Availability
* **NFR-R1 (SLA):** The core platform must maintain 99.99% uptime. 
* **NFR-R2 (AI Fallback):** The backend must implement the Circuit Breaker pattern. If the AMD AI layer is down or times out, the backend must seamlessly fall back to deterministic rules (e.g., standard ElasticSearch ranking instead of M1) so the frontend experience is never completely broken.

### 5.4 Scalability
* **NFR-SC1:** The architecture must scale automatically to handle 10,000 concurrent users and 1,000,000 daily inference requests without manual intervention.

### 5.5 Usability & Accessibility
* **NFR-U1:** The web frontend must comply with WCAG 2.1 Level AA standards to support industrial users with varying accessibility needs.
* **NFR-U2:** The UI must clearly distinguish between "AI-generated recommendations" and "System facts" using distinct iconography and tooltips.

---

## 6. Integration & Interface Requirements

### 6.1 External AI Subsystem Interface
* The backend will communicate with the AMD AI cluster via a unified internal REST API: `POST https://ai-internal.samanvay.com/v1/decide/{model_id}`.
* **Timeouts:** The backend HTTP client must enforce strict timeouts: 500ms for sync models, 5s for batch models.
* **Retries:** Exponential backoff must be used for 5xx errors; 4xx errors should not be retried.

### 6.2 Internal Data Interfaces
* **DynamoDB Streams:** Any change to the Machinery Catalog must emit a stream event to update both ElasticSearch and the external Qdrant Vector store.
* **Kafka/SQS:** High-throughput telemetry data from the mobile app or IoT gateways must be published directly to SQS/Kafka, bypassing standard synchronous Lambdas to prevent API Gateway throttling.
