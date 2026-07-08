import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import logger from '../../shared/utils/logger';
import { aiClient } from '../../shared/ai-client/ai-client';
import { CreateTenderInput, SubmitBidInput } from './tender.schema';

// ─── Types ──────────────────────────────────────────────────────

interface Bid {
  bid_id: string;
  tender_id: string;
  vendor_id: string;
  vendor_name: string;
  amount: number;
  delivery_days: number;
  warranty_months: number;
  spec_sheet: Record<string, string>;
  notes: string;
  fraud_check: Record<string, any> | null;
  submitted_at: string;
}

interface Tender {
  id: string;
  title: string;
  description: string;
  machine_type: string;
  specs: Record<string, string>;
  budget_max: number;
  deadline: string;
  required_certifications: string[];
  status: 'OPEN' | 'CLOSED' | 'EVALUATED' | 'AWARDED';
  created_by: string;
  bids: Bid[];
  evaluation: Record<string, any> | null;
  created_at: string;
}

// ─── In-Memory Tender Store ─────────────────────────────────────

const tenders: Map<string, Tender> = new Map<string, Tender>([
  ['TND-1001', {
    id: 'TND-1001',
    title: 'VMC 5-Axis Machine for Aerospace Plant',
    description: 'Seeking a high-precision 5-axis VMC for aerospace component manufacturing. Must handle titanium alloys.',
    machine_type: 'VMC 5-axis',
    specs: { table_size: '1000x500mm', spindle_speed: '12000rpm', tolerance: '±0.002mm' } as Record<string, string>,
    budget_max: 4000000,
    deadline: '2026-08-15T23:59:59Z',
    required_certifications: ['ISO 9001', 'CE', 'AS9100'],
    status: 'OPEN',
    created_by: 'USR-2201',
    bids: [
      {
        bid_id: 'BID-5001',
        tender_id: 'TND-1001',
        vendor_id: 'V-2341',
        vendor_name: 'Precision Tools India',
        amount: 3200000,
        delivery_days: 30,
        warranty_months: 24,
        spec_sheet: { table_size: '1000x500mm', spindle_speed: '15000rpm' },
        notes: 'Can deliver within 25 days for premium shipping.',
        fraud_check: null,
        submitted_at: '2026-07-01T10:30:00Z',
      },
      {
        bid_id: 'BID-5002',
        tender_id: 'TND-1001',
        vendor_id: 'V-1102',
        vendor_name: 'Industrial Machinery Co.',
        amount: 3450000,
        delivery_days: 35,
        warranty_months: 18,
        spec_sheet: { table_size: '1000x500mm', spindle_speed: '12000rpm' },
        notes: 'Includes operator training and 1-year maintenance contract.',
        fraud_check: null,
        submitted_at: '2026-07-02T14:15:00Z',
      },
    ],
    evaluation: null,
    created_at: '2026-06-20T09:00:00Z',
  }],
  ['TND-1002', {
    id: 'TND-1002',
    title: 'Bulk CNC Lathes for Automotive Parts',
    description: 'Need 10 CNC lathes for high-volume automotive shaft production. Must support bar feeding.',
    machine_type: 'CNC Lathe',
    specs: { chuck_size: '250mm', bar_capacity: '65mm', spindle_speed: '4500rpm' } as Record<string, string>,
    budget_max: 20000000,
    deadline: '2026-07-30T23:59:59Z',
    required_certifications: ['ISO 9001', 'IATF 16949'],
    status: 'CLOSED',
    created_by: 'USR-2201',
    bids: [
      {
        bid_id: 'BID-5003',
        tender_id: 'TND-1002',
        vendor_id: 'V-4455',
        vendor_name: 'Heavy Machinery Solutions',
        amount: 17500000,
        delivery_days: 60,
        warranty_months: 12,
        spec_sheet: { chuck_size: '250mm', bar_capacity: '65mm' },
        notes: 'Volume discount applied. Installation included.',
        fraud_check: null,
        submitted_at: '2026-07-10T08:45:00Z',
      },
    ],
    evaluation: null,
    created_at: '2026-06-25T11:00:00Z',
  }],
  ['TND-1003', {
    id: 'TND-1003',
    title: 'Wire EDM for Tool & Die Shop',
    description: 'High-accuracy wire EDM for precision die manufacturing. Surface finish Ra < 0.1μm required.',
    machine_type: 'Wire EDM',
    specs: { travel: '500x350mm', accuracy: '±0.001mm', wire_diameter: '0.1-0.3mm' } as Record<string, string>,
    budget_max: 5500000,
    deadline: '2026-09-01T23:59:59Z',
    required_certifications: ['ISO 9001', 'CE'],
    status: 'OPEN',
    created_by: 'USR-2201',
    bids: [],
    evaluation: null,
    created_at: '2026-07-05T16:30:00Z',
  }],
]);

// ─── Controller ─────────────────────────────────────────────────

export const tenderController = {
  /**
   * GET /v1/tender
   * List all tenders.
   */
  listTenders(req: Request, res: Response): void {
    const { status } = req.query;
    let tenderList = Array.from(tenders.values());

    if (status) {
      tenderList = tenderList.filter(t => t.status === (status as string).toUpperCase());
    }

    // Return tenders without full bid details in list view
    const summary = tenderList.map(t => ({
      id: t.id,
      title: t.title,
      machine_type: t.machine_type,
      budget_max: t.budget_max,
      deadline: t.deadline,
      status: t.status,
      bid_count: t.bids.length,
      created_at: t.created_at,
    }));

    res.json({
      tenders: summary,
      total: summary.length,
    });
  },

  /**
   * GET /v1/tender/:id
   * Get tender detail with bids.
   */
  getTender(req: Request, res: Response): void {
    const tender = tenders.get(req.params.id as string);

    if (!tender) {
      res.status(404).json({
        error: 'Not Found',
        message: `Tender with ID ${req.params.id} not found.`,
      });
      return;
    }

    res.json({ tender });
  },

  /**
   * POST /v1/tender
   * Create a new tender. Auth: BUYER or ADMIN.
   */
  createTender(req: Request, res: Response): void {
    const input = req.body as CreateTenderInput;
    const user = req.user!;

    const newTender: Tender = {
      id: `TND-${uuidv4().substring(0, 4).toUpperCase()}`,
      title: input.title,
      description: input.description,
      machine_type: input.machine_type,
      specs: input.specs || {},
      budget_max: input.budget_max,
      deadline: input.deadline,
      required_certifications: input.required_certifications || [],
      status: 'OPEN',
      created_by: user.userId,
      bids: [],
      evaluation: null,
      created_at: new Date().toISOString(),
    };

    tenders.set(newTender.id, newTender);
    logger.info('Tender created', { tenderId: newTender.id, createdBy: user.userId });

    res.status(201).json({
      message: 'Tender created successfully.',
      tender: newTender,
    });
  },

  /**
   * POST /v1/tender/:id/bids
   * Submit a bid on a tender. Auth: VENDOR. Includes M4 fraud check.
   */
  async submitBid(req: Request, res: Response): Promise<void> {
    const tender = tenders.get(req.params.id as string);
    const user = req.user!;
    const input = req.body as SubmitBidInput;

    if (!tender) {
      res.status(404).json({
        error: 'Not Found',
        message: `Tender with ID ${req.params.id} not found.`,
      });
      return;
    }

    if (tender.status !== 'OPEN') {
      res.status(400).json({
        error: 'Bad Request',
        message: 'This tender is no longer accepting bids.',
      });
      return;
    }

    // Check deadline
    if (new Date(tender.deadline) < new Date()) {
      res.status(400).json({
        error: 'Bad Request',
        message: 'The deadline for this tender has passed.',
      });
      return;
    }

    const bidId = `BID-${uuidv4().substring(0, 4).toUpperCase()}`;

    // Run M4 fraud detection on the bid
    logger.info('Running fraud check on bid', { bidId, tenderId: tender.id });
    const fraudResult = await aiClient.decide('M4', {
      entity_id: bidId,
      entity_type: 'bid',
      vendor_id: input.vendor_id,
      amount: input.amount,
      tender_budget: tender.budget_max,
    });

    const fraudDecision = fraudResult.decision;

    // If FRAUD detected with high confidence, block the bid
    if (fraudDecision.verdict === 'FRAUD' && fraudDecision.confidence > 0.90) {
      logger.warn('Bid blocked — fraud detected', { bidId, signals: fraudDecision.signals });
      res.status(403).json({
        error: 'Forbidden',
        message: 'This submission has been blocked by our security system.',
      });
      return;
    }

    const newBid: Bid = {
      bid_id: bidId,
      tender_id: tender.id,
      vendor_id: input.vendor_id,
      vendor_name: user.name,
      amount: input.amount,
      delivery_days: input.delivery_days,
      warranty_months: input.warranty_months || 12,
      spec_sheet: input.spec_sheet || {},
      notes: input.notes || '',
      fraud_check: {
        verdict: fraudDecision.verdict,
        confidence: fraudDecision.confidence,
        signals: fraudDecision.signals,
      },
      submitted_at: new Date().toISOString(),
    };

    tender.bids.push(newBid);
    logger.info('Bid submitted', {
      bidId,
      tenderId: tender.id,
      vendorId: input.vendor_id,
      fraudVerdict: fraudDecision.verdict,
    });

    res.status(201).json({
      message: 'Bid submitted successfully.',
      bid: newBid,
      fraud_screening: {
        verdict: fraudDecision.verdict,
        message: fraudDecision.verdict === 'SUSPICIOUS'
          ? 'Your bid has been accepted but flagged for additional review.'
          : 'Bid passed security screening.',
      },
    });
  },

  /**
   * POST /v1/tender/:id/evaluate
   * AI bid evaluation (M2). Auth: BUYER or ADMIN.
   */
  async evaluateTender(req: Request, res: Response): Promise<void> {
    const tender = tenders.get(req.params.id as string);

    if (!tender) {
      res.status(404).json({
        error: 'Not Found',
        message: `Tender with ID ${req.params.id} not found.`,
      });
      return;
    }

    if (tender.bids.length === 0) {
      res.status(400).json({
        error: 'Bad Request',
        message: 'No bids have been submitted for this tender.',
      });
      return;
    }

    logger.info('Running AI bid evaluation', { tenderId: tender.id, bidCount: tender.bids.length });

    const aiResponse = await aiClient.decide('M2', {
      tender_id: tender.id,
      tender_specs: tender.specs,
      budget_max: tender.budget_max,
      bids: tender.bids.map(b => ({
        bid_id: b.bid_id,
        vendor_id: b.vendor_id,
        amount: b.amount,
        delivery_days: b.delivery_days,
        warranty_months: b.warranty_months,
        spec_sheet: b.spec_sheet,
      })),
    });

    // Update tender status
    tender.status = 'EVALUATED';
    tender.evaluation = aiResponse.decision;

    logger.info('Tender evaluated', {
      tenderId: tender.id,
      winningBid: aiResponse.decision.recommendation?.winning_bid_id,
    });

    res.json({
      message: 'Tender evaluation complete.',
      evaluation: aiResponse.decision,
      model_id: aiResponse.model_id,
      confidence: aiResponse.confidence,
      latency_ms: aiResponse.latency_ms,
      fallback_used: aiResponse.fallback_used,
    });
  },
};
