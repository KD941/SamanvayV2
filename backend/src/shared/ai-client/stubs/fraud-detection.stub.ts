/**
 * M4 — Fraud & Anomaly Detector Stub
 * Returns fraud verdict for transactions and content submissions.
 */
export function fraudDetectionStub(context: Record<string, any>): Record<string, any> {
  const entityId = context.entity_id || context.bid_id || 'ENTITY-0000';
  const entityType = context.entity_type || 'transaction';

  // Simulate mostly CLEAN verdicts with occasional SUSPICIOUS
  // Use a hash-like approach for determinism
  const hash = entityId.split('').reduce((acc: number, c: string) => acc + c.charCodeAt(0), 0);
  const verdictIdx = hash % 10;

  let verdict: string;
  let confidence: number;
  let action: string;
  let signals: string[];
  let autoSuppress: boolean;

  if (verdictIdx === 0) {
    // 10% chance of FRAUD
    verdict = 'FRAUD';
    confidence = 0.95;
    action = 'auto_block_and_suspend';
    signals = ['duplicate_ip_address', 'velocity_anomaly', 'known_fraud_pattern'];
    autoSuppress = true;
  } else if (verdictIdx <= 2) {
    // 20% chance of SUSPICIOUS
    verdict = 'SUSPICIOUS';
    confidence = 0.79;
    action = 'hold_for_moderation';
    signals = ['account_age_2_days', 'unusual_bid_amount', 'first_transaction'];
    autoSuppress = false;
  } else {
    // 70% CLEAN
    verdict = 'CLEAN';
    confidence = 0.96;
    action = 'pass_through';
    signals = [];
    autoSuppress = false;
  }

  return {
    entity_id: entityId,
    entity_type: entityType,
    verdict,
    confidence,
    signals,
    action,
    auto_suppress: autoSuppress,
  };
}
