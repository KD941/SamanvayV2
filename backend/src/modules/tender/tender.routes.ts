import { Router } from 'express';
import { tenderController } from './tender.controller';
import { requireAuth, requireRole } from '../../shared/middleware/auth.middleware';
import { validate } from '../../shared/middleware/validate';
import { createTenderSchema, submitBidSchema } from './tender.schema';

const router = Router();

// GET /v1/tender — No auth required
router.get('/', tenderController.listTenders);

// GET /v1/tender/:id — No auth required
router.get('/:id', tenderController.getTender);

// POST /v1/tender — Auth: BUYER or ADMIN
router.post('/', requireAuth, requireRole('BUYER', 'ADMIN'), validate(createTenderSchema), tenderController.createTender);

// POST /v1/tender/:id/bids — Auth: VENDOR
router.post('/:id/bids', requireAuth, requireRole('VENDOR'), validate(submitBidSchema), tenderController.submitBid);

// POST /v1/tender/:id/evaluate — Auth: BUYER or ADMIN
router.post('/:id/evaluate', requireAuth, requireRole('BUYER', 'ADMIN'), tenderController.evaluateTender);

export default router;
