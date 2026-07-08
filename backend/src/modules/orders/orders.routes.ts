import { Router } from 'express';
import { ordersController } from './orders.controller';
import { requireAuth, requireRole } from '../../shared/middleware/auth.middleware';
import { validate } from '../../shared/middleware/validate';
import { placeOrderSchema } from './orders.schema';

const router = Router();

// GET /v1/orders — Auth required
router.get('/', requireAuth, ordersController.listOrders);

// POST /v1/orders — Auth: BUYER, uses AI M6
router.post('/', requireAuth, requireRole('BUYER'), validate(placeOrderSchema), ordersController.placeOrder);

// GET /v1/orders/telemetry/:machineId — No auth required
router.get('/telemetry/:machineId', ordersController.getTelemetry);

// GET /v1/orders/maintenance/:machineId — No auth required, uses AI M3
router.get('/maintenance/:machineId', ordersController.getMaintenance);

export default router;
