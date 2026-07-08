import { Request, Response } from 'express';
import logger from '../../shared/utils/logger';
import { aiClient } from '../../shared/ai-client/ai-client';

// ─── In-Memory Machine Catalog ──────────────────────────────────

interface Machine {
  id: string;
  name: string;
  category: string;
  manufacturer: string;
  price: number;
  specs: Record<string, string>;
  certifications: string[];
  imageUrl: string;
  rating: number;
  reviewCount: number;
  vendorId: string;
  vendorName: string;
  inStock: boolean;
  deliveryDays: number;
  description: string;
}

const machines: Machine[] = [
  {
    id: 'MCH-1001',
    name: 'VMC 5-Axis Precision Pro',
    category: 'VMC Machines',
    manufacturer: 'Makino',
    price: 3200000,
    specs: { table_size: '1000x500mm', spindle_speed: '12000rpm', axes: '5', tolerance: '±0.002mm' },
    certifications: ['ISO 9001', 'CE', 'UL'],
    imageUrl: '/images/vmc-5axis.jpg',
    rating: 4.8,
    reviewCount: 124,
    vendorId: 'V-2341',
    vendorName: 'Precision Tools India',
    inStock: true,
    deliveryDays: 30,
    description: 'High-precision 5-axis vertical machining center for complex aerospace and automotive components.',
  },
  {
    id: 'MCH-1002',
    name: 'CNC Lathe Master 3000',
    category: 'CNC Lathes',
    manufacturer: 'DMG Mori',
    price: 1850000,
    specs: { chuck_size: '250mm', max_turning_length: '500mm', spindle_speed: '4500rpm', bar_capacity: '65mm' },
    certifications: ['ISO 9001', 'CE'],
    imageUrl: '/images/cnc-lathe.jpg',
    rating: 4.6,
    reviewCount: 89,
    vendorId: 'V-1102',
    vendorName: 'Industrial Machinery Co.',
    inStock: true,
    deliveryDays: 21,
    description: 'Versatile CNC turning center for high-volume production of cylindrical components.',
  },
  {
    id: 'MCH-1003',
    name: 'Hydraulic Press HP-500',
    category: 'Press Machines',
    manufacturer: 'Schuler',
    price: 2400000,
    specs: { tonnage: '500T', bed_size: '1200x800mm', stroke: '400mm', speed: '25mm/s' },
    certifications: ['ISO 9001', 'CE', 'OSHA'],
    imageUrl: '/images/hydraulic-press.jpg',
    rating: 4.5,
    reviewCount: 67,
    vendorId: 'V-4455',
    vendorName: 'Heavy Machinery Solutions',
    inStock: true,
    deliveryDays: 45,
    description: 'Heavy-duty hydraulic press for metal forming, stamping, and deep drawing operations.',
  },
  {
    id: 'MCH-1004',
    name: 'Surface Grinder SG-200',
    category: 'Grinding Machines',
    manufacturer: 'Okamoto',
    price: 1200000,
    specs: { table_size: '600x300mm', spindle_speed: '1800rpm', wheel_diameter: '200mm', surface_finish: 'Ra 0.1μm' },
    certifications: ['ISO 9001'],
    imageUrl: '/images/surface-grinder.jpg',
    rating: 4.3,
    reviewCount: 45,
    vendorId: 'V-0998',
    vendorName: 'Finish First Engineering',
    inStock: false,
    deliveryDays: 60,
    description: 'Precision surface grinder for achieving mirror-finish surfaces on hardened steel components.',
  },
  {
    id: 'MCH-1005',
    name: 'Wire EDM Precision X1',
    category: 'EDM Machines',
    manufacturer: 'Sodick',
    price: 4500000,
    specs: { travel: '500x350x300mm', wire_diameter: '0.1-0.3mm', accuracy: '±0.001mm', surface_finish: 'Ra 0.05μm' },
    certifications: ['ISO 9001', 'CE', 'JIS'],
    imageUrl: '/images/wire-edm.jpg',
    rating: 4.9,
    reviewCount: 34,
    vendorId: 'V-2341',
    vendorName: 'Precision Tools India',
    inStock: true,
    deliveryDays: 35,
    description: 'Ultra-precision wire EDM for die & mold making and complex profile cutting.',
  },
  {
    id: 'MCH-1006',
    name: 'Industrial Robot Arm RA-600',
    category: 'Robotics',
    manufacturer: 'FANUC',
    price: 5800000,
    specs: { payload: '60kg', reach: '2000mm', axes: '6', repeatability: '±0.02mm' },
    certifications: ['ISO 9001', 'CE', 'RIA'],
    imageUrl: '/images/robot-arm.jpg',
    rating: 4.7,
    reviewCount: 56,
    vendorId: 'V-1102',
    vendorName: 'Industrial Machinery Co.',
    inStock: true,
    deliveryDays: 25,
    description: 'High-payload 6-axis industrial robot for welding, material handling, and assembly automation.',
  },
];

// ─── Controller ─────────────────────────────────────────────────

export const catalogController = {
  /**
   * GET /v1/catalog/machines
   * List all machines with optional filtering.
   */
  listMachines(req: Request, res: Response): void {
    const { category, minPrice, maxPrice, inStock, search } = req.query;

    let filtered = [...machines];

    if (category) {
      filtered = filtered.filter(m => m.category.toLowerCase().includes((category as string).toLowerCase()));
    }
    if (minPrice) {
      filtered = filtered.filter(m => m.price >= Number(minPrice));
    }
    if (maxPrice) {
      filtered = filtered.filter(m => m.price <= Number(maxPrice));
    }
    if (inStock === 'true') {
      filtered = filtered.filter(m => m.inStock);
    }
    if (search) {
      const q = (search as string).toLowerCase();
      filtered = filtered.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.manufacturer.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
      );
    }

    res.json({
      machines: filtered,
      total: filtered.length,
      page: 1,
      pageSize: filtered.length,
    });
  },

  /**
   * GET /v1/catalog/machines/:id
   * Get a single machine by ID.
   */
  getMachine(req: Request, res: Response): void {
    const id = req.params.id as string;
    const machine = machines.find(m => m.id === id);

    if (!machine) {
      res.status(404).json({
        error: 'Not Found',
        message: `Machine with ID ${id} not found.`,
      });
      return;
    }

    res.json({ machine });
  },

  /**
   * POST /v1/catalog/search
   * AI-powered vendor matching (M1).
   */
  async search(req: Request, res: Response): Promise<void> {
    const searchInput = req.body;

    logger.info('AI vendor match requested', { machine_type: searchInput.machine_type });

    const aiResponse = await aiClient.decide('M1', searchInput);

    res.json({
      search_query: searchInput,
      ai_results: aiResponse.decision,
      model_id: aiResponse.model_id,
      confidence: aiResponse.confidence,
      latency_ms: aiResponse.latency_ms,
      fallback_used: aiResponse.fallback_used,
    });
  },

  /**
   * GET /v1/catalog/recommendations
   * AI product recommendations (M7). Auth required.
   */
  async recommendations(req: Request, res: Response): Promise<void> {
    const user = req.user!;

    logger.info('AI recommendations requested', { userId: user.userId });

    const aiResponse = await aiClient.decide('M7', {
      user_id: user.userId,
      search_context: req.query.context || 'browse',
    });

    res.json({
      recommendations: aiResponse.decision,
      model_id: aiResponse.model_id,
      confidence: aiResponse.confidence,
      latency_ms: aiResponse.latency_ms,
      fallback_used: aiResponse.fallback_used,
    });
  },

  /**
   * GET /v1/catalog/pricing/:productId
   * Dynamic pricing advisor (M5). Auth required.
   */
  async pricing(req: Request, res: Response): Promise<void> {
    const productId = req.params.productId as string;
    const machine = machines.find(m => m.id === productId);

    logger.info('AI pricing requested', { productId });

    const aiResponse = await aiClient.decide('M5', {
      product_id: productId,
      current_price: machine?.price || 2000000,
    });

    res.json({
      pricing: aiResponse.decision,
      model_id: aiResponse.model_id,
      confidence: aiResponse.confidence,
      latency_ms: aiResponse.latency_ms,
      fallback_used: aiResponse.fallback_used,
    });
  },
};
