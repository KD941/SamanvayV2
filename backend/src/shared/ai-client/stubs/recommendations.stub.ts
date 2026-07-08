/**
 * M7 — Product Recommendation Ranker Stub
 * Returns personalized product recommendations with relevance scores.
 */
export function recommendationsStub(context: Record<string, any>): Record<string, any> {
  const userId = context.user_id || context.userId || 'USR-0000';
  const searchContext = context.search_context || context.query || 'industrial machinery';

  return {
    user_id: userId,
    context: `search:${searchContext}`,
    recommendations: [
      {
        product_id: 'PROD-1142',
        name: 'VMC 5-Axis Pro',
        relevance_score: 0.96,
        reason: 'matches_past_purchase_profile',
        category: 'VMC Machines',
        price: 3200000,
      },
      {
        product_id: 'PROD-2210',
        name: 'CNC Lathe Master 3000',
        relevance_score: 0.91,
        reason: 'top_rated_in_segment',
        category: 'CNC Lathes',
        price: 1850000,
      },
      {
        product_id: 'PROD-0887',
        name: 'Hydraulic Press HP-500',
        relevance_score: 0.87,
        reason: 'similar_buyers_chose_this',
        category: 'Press Machines',
        price: 2400000,
      },
      {
        product_id: 'PROD-3310',
        name: 'Surface Grinder SG-200',
        relevance_score: 0.82,
        reason: 'trending_in_your_industry',
        category: 'Grinding Machines',
        price: 1200000,
      },
      {
        product_id: 'PROD-4421',
        name: 'Wire EDM Precision X1',
        relevance_score: 0.78,
        reason: 'complementary_to_recent_purchase',
        category: 'EDM Machines',
        price: 4500000,
      },
    ],
    diversity_applied: true,
    confidence: 0.90,
  };
}
