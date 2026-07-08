import axios, { AxiosInstance } from 'axios';
import logger from '../utils/logger';

// Import all model stubs
import { vendorMatchStub } from './stubs/vendor-match.stub';
import { bidEvaluationStub } from './stubs/bid-evaluation.stub';
import { maintenanceStub } from './stubs/maintenance.stub';
import { fraudDetectionStub } from './stubs/fraud-detection.stub';
import { pricingStub } from './stubs/pricing.stub';
import { riskScorerStub } from './stubs/risk-scorer.stub';
import { recommendationsStub } from './stubs/recommendations.stub';

// ─── Types ──────────────────────────────────────────────────────

export interface AIDecisionRequest {
  request_id: string;
  context: Record<string, any>;
  options?: {
    confidence_threshold?: number;
    return_explanation?: boolean;
  };
}

export interface AIDecisionResponse {
  request_id: string;
  model_id: string;
  decision: Record<string, any>;
  confidence: number;
  latency_ms: number;
  explanation?: Record<string, any>;
  fallback_used: boolean;
  timestamp: string;
}

type ModelId = 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6' | 'M7';

// ─── Stub Registry ─────────────────────────────────────────────

const STUB_HANDLERS: Record<ModelId, (context: Record<string, any>) => Record<string, any>> = {
  M1: vendorMatchStub,
  M2: bidEvaluationStub,
  M3: maintenanceStub,
  M4: fraudDetectionStub,
  M5: pricingStub,
  M6: riskScorerStub,
  M7: recommendationsStub,
};

// ─── AI Client Class ────────────────────────────────────────────

class AIClient {
  private httpClient: AxiosInstance | null = null;
  private tritonUrl: string;
  private circuitOpen: boolean = false;
  private failureCount: number = 0;
  private lastFailure: number = 0;
  private readonly FAILURE_THRESHOLD = 5;
  private readonly RECOVERY_TIME_MS = 30_000; // 30 seconds

  constructor() {
    this.tritonUrl = process.env.TRITON_INFERENCE_URL || 'http://localhost:8001/v1/decide';

    try {
      this.httpClient = axios.create({
        baseURL: this.tritonUrl,
        timeout: 5000,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    } catch {
      logger.warn('AI Client: Could not create HTTP client, will use stubs only');
    }
  }

  /**
   * Send a decision request to the AI inference cluster.
   * Falls back to stubs if Triton is unreachable or in development mode.
   */
  async decide(modelId: ModelId, context: Record<string, any>, options?: AIDecisionRequest['options']): Promise<AIDecisionResponse> {
    const startTime = Date.now();
    const requestId = `req-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;

    // In development mode or if circuit is open, use stubs directly
    if (process.env.NODE_ENV !== 'production' || this.isCircuitOpen()) {
      return this.useStub(modelId, requestId, context, startTime);
    }

    // Try the real Triton endpoint
    try {
      const response = await this.httpClient!.post(`/${modelId}`, {
        request_id: requestId,
        context,
        options: options || { confidence_threshold: 0.75, return_explanation: true },
      });

      this.resetCircuit();
      return response.data as AIDecisionResponse;
    } catch (error: any) {
      logger.warn(`AI Client: Triton call failed for ${modelId}, using fallback`, {
        error: error.message,
        modelId,
      });

      this.recordFailure();
      return this.useStub(modelId, requestId, context, startTime);
    }
  }

  private useStub(modelId: ModelId, requestId: string, context: Record<string, any>, startTime: number): AIDecisionResponse {
    const stubHandler = STUB_HANDLERS[modelId];
    const decision = stubHandler(context);
    const latency = Date.now() - startTime;

    logger.debug(`AI Client: Using stub for ${modelId}`, { modelId, latency });

    return {
      request_id: requestId,
      model_id: modelId,
      decision,
      confidence: decision.confidence || 0.85,
      latency_ms: latency,
      fallback_used: true,
      timestamp: new Date().toISOString(),
    };
  }

  private isCircuitOpen(): boolean {
    if (!this.circuitOpen) return false;

    // Check if recovery time has passed
    if (Date.now() - this.lastFailure > this.RECOVERY_TIME_MS) {
      logger.info('AI Client: Circuit breaker transitioning to half-open');
      this.circuitOpen = false;
      this.failureCount = 0;
      return false;
    }

    return true;
  }

  private recordFailure(): void {
    this.failureCount++;
    this.lastFailure = Date.now();

    if (this.failureCount >= this.FAILURE_THRESHOLD) {
      logger.warn('AI Client: Circuit breaker OPENED — too many failures');
      this.circuitOpen = true;
    }
  }

  private resetCircuit(): void {
    this.failureCount = 0;
    this.circuitOpen = false;
  }
}

// Singleton instance
export const aiClient = new AIClient();
