import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import logger from '../../shared/utils/logger';
import { aiClient } from '../../shared/ai-client/ai-client';
import { PlaceOrderInput } from './orders.schema';

// ─── Types ──────────────────────────────────────────────────────

interface Order {
  id: string;
  buyer_id: string;
  machine_id: string;
  machine_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  status: 'PENDING' | 'RISK_REVIEW' | 'CONFIRMED' | 'BLOCKED' | 'SHIPPED' | 'DELIVERED';
  risk_assessment: Record<string, any> | null;
  delivery_address: string;
  notes: string;
  created_at: string;
}

// ─── In-Memory Stores ───────────────────────────────────────────

const orders: Map<string, Order> = new Map([
  ['ORD-8001', {
    id: 'ORD-8001',
    buyer_id: 'USR-2201',
    machine_id: 'MCH-1001',
    machine_name: 'VMC 5-Axis Precision Pro',
    quantity: 1,
    unit_price: 3200000,
    total_price: 3200000,
    status: 'CONFIRMED',
    risk_assessment: { risk_score: 25, risk_level: 'LOW', decision: 'proceed' },
    delivery_address: 'Plot 42, Industrial Area Phase II, Gujarat',
    notes: 'Urgent delivery requested.',
    created_at: '2026-06-15T10:00:00Z',
  }],
  ['ORD-8002', {
    id: 'ORD-8002',
    buyer_id: 'USR-2201',
    machine_id: 'MCH-1002',
    machine_name: 'CNC Lathe Master 3000',
    quantity: 3,
    unit_price: 1850000,
    total_price: 5550000,
    status: 'SHIPPED',
    risk_assessment: { risk_score: 42, risk_level: 'MEDIUM', decision: 'proceed_with_standard_monitoring' },
    delivery_address: 'MIDC Bhosari, Pune, Maharashtra',
    notes: '',
    created_at: '2026-05-20T14:30:00Z',
  }],
]);

// Machine price lookup (simplified)
const MACHINE_PRICES: Record<string, { name: string; price: number; vendorId: string }> = {
  'MCH-1001': { name: 'VMC 5-Axis Precision Pro', price: 3200000, vendorId: 'V-2341' },
  'MCH-1002': { name: 'CNC Lathe Master 3000', price: 1850000, vendorId: 'V-1102' },
  'MCH-1003': { name: 'Hydraulic Press HP-500', price: 2400000, vendorId: 'V-4455' },
  'MCH-1004': { name: 'Surface Grinder SG-200', price: 1200000, vendorId: 'V-0998' },
  'MCH-1005': { name: 'Wire EDM Precision X1', price: 4500000, vendorId: 'V-2341' },
  'MCH-1006': { name: 'Industrial Robot Arm RA-600', price: 5800000, vendorId: 'V-1102' },
};

// ─── Telemetry Data Generator ───────────────────────────────────

function generateTelemetry(machineId: string) {
  const now = Date.now();
  const points = [];

  for (let i = 59; i >= 0; i--) {
    const timestamp = new Date(now - i * 60000).toISOString();
    points.push({
      timestamp,
      vibration_hz: +(10 + Math.random() * 8).toFixed(2),
      temperature_c: +(38 + Math.random() * 20).toFixed(1),
      spindle_load_pct: +(50 + Math.random() * 40).toFixed(1),
      oil_pressure_bar: +(3.0 + Math.random() * 2).toFixed(2),
      cycle_count: Math.floor(14000 + Math.random() * 2000),
      power_consumption_kw: +(15 + Math.random() * 10).toFixed(1),
    });
  }

  return {
    machine_id: machineId,
    data_points: points,
    period: '60_minutes',
    resolution: '1_minute',
    generated_at: new Date().toISOString(),
  };
}

// ─── Controller ─────────────────────────────────────────────────

export const ordersController = {
  /**
   * GET /v1/orders
   * List buyer's orders. Auth required.
   */
  listOrders(req: Request, res: Response): void {
    const user = req.user!;

    // Filter orders by buyer ID (admins see all)
    let userOrders = Array.from(orders.values());
    if (user.role !== 'ADMIN') {
      userOrders = userOrders.filter(o => o.buyer_id === user.userId);
    }

    res.json({
      orders: userOrders,
      total: userOrders.length,
    });
  },

  /**
   * POST /v1/orders
   * Place a new order. Auth: BUYER. Includes M6 risk scoring.
   */
  async placeOrder(req: Request, res: Response): Promise<void> {
    const user = req.user!;
    const input = req.body as PlaceOrderInput;

    // Validate machine exists
    const machineInfo = MACHINE_PRICES[input.machineId];
    if (!machineInfo) {
      res.status(404).json({
        error: 'Not Found',
        message: `Machine ${input.machineId} not found in catalog.`,
      });
      return;
    }

    const orderId = `ORD-${uuidv4().substring(0, 4).toUpperCase()}`;
    const totalPrice = machineInfo.price * input.quantity;

    // Run M6 procurement risk scoring
    logger.info('Running risk assessment', { orderId, machineId: input.machineId });
    const riskResult = await aiClient.decide('M6', {
      order_id: orderId,
      buyer_id: user.userId,
      vendor_id: machineInfo.vendorId,
      machine_id: input.machineId,
      total_value: totalPrice,
      quantity: input.quantity,
    });

    const riskDecision = riskResult.decision;

    // Check for hard blocks
    if (riskDecision.risk_score > 85 || (riskDecision.blocking_flags && riskDecision.blocking_flags.length > 0)) {
      logger.warn('Order blocked — high risk', {
        orderId,
        riskScore: riskDecision.risk_score,
        blockingFlags: riskDecision.blocking_flags,
      });

      res.status(422).json({
        error: 'Order Blocked',
        message: 'This order has been blocked due to risk assessment.',
        risk_assessment: {
          risk_score: riskDecision.risk_score,
          risk_level: riskDecision.risk_level,
          blocking_flags: riskDecision.blocking_flags,
          soft_warnings: riskDecision.soft_warnings,
        },
      });
      return;
    }

    // Create the order
    const newOrder: Order = {
      id: orderId,
      buyer_id: user.userId,
      machine_id: input.machineId,
      machine_name: machineInfo.name,
      quantity: input.quantity,
      unit_price: machineInfo.price,
      total_price: totalPrice,
      status: riskDecision.risk_score > 65 ? 'RISK_REVIEW' : 'CONFIRMED',
      risk_assessment: riskDecision,
      delivery_address: input.delivery_address || '',
      notes: input.notes || '',
      created_at: new Date().toISOString(),
    };

    orders.set(orderId, newOrder);
    logger.info('Order placed', {
      orderId,
      buyerId: user.userId,
      totalPrice,
      riskScore: riskDecision.risk_score,
      status: newOrder.status,
    });

    res.status(201).json({
      message: newOrder.status === 'RISK_REVIEW'
        ? 'Order placed but requires enhanced monitoring due to risk assessment.'
        : 'Order placed successfully.',
      order: newOrder,
    });
  },

  /**
   * GET /v1/orders/telemetry/:machineId
   * Get sensor telemetry data for a machine.
   */
  getTelemetry(req: Request, res: Response): void {
    const machineId = req.params.machineId as string;

    // Validate machine exists
    if (!MACHINE_PRICES[machineId]) {
      res.status(404).json({
        error: 'Not Found',
        message: `Machine ${machineId} not found.`,
      });
      return;
    }

    const telemetry = generateTelemetry(machineId as string);
    res.json(telemetry);
  },

  /**
   * GET /v1/orders/maintenance/:machineId
   * Predictive maintenance assessment (M3).
   */
  async getMaintenance(req: Request, res: Response): Promise<void> {
    const machineId = req.params.machineId as string;

    // Validate machine exists
    if (!MACHINE_PRICES[machineId]) {
      res.status(404).json({
        error: 'Not Found',
        message: `Machine ${machineId} not found.`,
      });
      return;
    }

    logger.info('Running predictive maintenance', { machineId });

    const aiResponse = await aiClient.decide('M3', {
      machine_id: machineId,
    });

    res.json({
      maintenance: aiResponse.decision,
      model_id: aiResponse.model_id,
      confidence: aiResponse.confidence,
      latency_ms: aiResponse.latency_ms,
      fallback_used: aiResponse.fallback_used,
    });
  },
};
