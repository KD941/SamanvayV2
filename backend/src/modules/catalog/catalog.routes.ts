import { Router } from 'express';
import { catalogController } from './catalog.controller';
import { requireAuth } from '../../shared/middleware/auth.middleware';
import { validate } from '../../shared/middleware/validate';
import { searchSchema } from './catalog.schema';

const router = Router();

// GET /v1/catalog/machines — No auth required
router.get('/machines', catalogController.listMachines);

// GET /v1/catalog/machines/:id — No auth required
router.get('/machines/:id', catalogController.getMachine);

// POST /v1/catalog/search — No auth, uses AI M1
router.post('/search', validate(searchSchema), catalogController.search);

// GET /v1/catalog/recommendations — Auth required, uses AI M7
router.get('/recommendations', requireAuth, catalogController.recommendations);

// GET /v1/catalog/pricing/:productId — Auth required, uses AI M5
router.get('/pricing/:productId', requireAuth, catalogController.pricing);

export default router;
