/**
 * M6 — Procurement Risk Scorer Stub
 * Returns risk score 0–100 with blocking flags for order placement.
 */
export function riskScorerStub(context: Record<string, any>): Record<string, any> {
  const orderId = context.order_id || context.orderId || 'ORD-0000';
  const vendorId = context.vendor_id || 'V-0000';

  // Deterministic risk based on order ID
  const hash = orderId.split('').reduce((acc: number, c: string) => acc + c.charCodeAt(0), 0);
  const riskScore = (hash % 80) + 10; // Range: 10–89

  let riskLevel: string;
  let decision: string;
  let blockingFlags: string[] = [];
  let softWarnings: string[] = [];
  let bufferDays = 0;

  if (riskScore > 85) {
    riskLevel = 'CRITICAL';
    decision = 'block_order';
    blockingFlags = ['vendor_fraud_flag_active', 'risk_score_exceeds_threshold'];
    softWarnings = ['multiple_disputes_on_record'];
    bufferDays = 0;
  } else if (riskScore > 65) {
    riskLevel = 'MEDIUM_HIGH';
    decision = 'proceed_with_enhanced_monitoring';
    softWarnings = ['vendor_has_2_late_deliveries_past_6_months', 'spec_complexity_high'];
    bufferDays = 7;
  } else if (riskScore > 40) {
    riskLevel = 'MEDIUM';
    decision = 'proceed_with_standard_monitoring';
    softWarnings = ['first_order_with_vendor'];
    bufferDays = 3;
  } else {
    riskLevel = 'LOW';
    decision = 'proceed';
    bufferDays = 0;
  }

  return {
    order_id: orderId,
    vendor_id: vendorId,
    risk_score: riskScore,
    risk_level: riskLevel,
    blocking_flags: blockingFlags,
    soft_warnings: softWarnings,
    decision,
    recommended_sla_buffer_days: bufferDays,
    confidence: 0.87,
  };
}
