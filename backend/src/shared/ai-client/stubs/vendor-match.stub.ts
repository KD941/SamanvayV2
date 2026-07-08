/**
 * M1 — Vendor Match Scorer Stub
 * Returns ranked vendor list with compatibility scores.
 */
export function vendorMatchStub(context: Record<string, any>): Record<string, any> {
  const machineType = context.machine_type || 'CNC Machine';

  return {
    ranked_vendors: [
      {
        vendor_id: 'V-2341',
        score: 0.94,
        match_reasons: ['CE certified', 'Gujarat hub', '3 past orders', `${machineType} specialist`],
        risk_flag: null,
      },
      {
        vendor_id: 'V-1102',
        score: 0.81,
        match_reasons: ['ISO 9001', 'Similar spec history', 'Competitive pricing'],
        risk_flag: 'delivery_delay_history',
      },
      {
        vendor_id: 'V-4455',
        score: 0.76,
        match_reasons: ['Large inventory', 'National coverage'],
        risk_flag: null,
      },
      {
        vendor_id: 'V-0998',
        score: 0.68,
        match_reasons: ['Budget-friendly', 'Quick delivery'],
        risk_flag: 'new_vendor_no_track_record',
      },
    ],
    decision: 'recommend_top_3',
    confidence: 0.91,
  };
}
