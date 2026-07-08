import { Router } from 'express';
import { identityController } from './identity.controller';
import { requireAuth } from '../../shared/middleware/auth.middleware';
import { validate } from '../../shared/middleware/validate';
import { loginSchema, registerSchema } from './identity.schema';

const router = Router();

// POST /v1/identity/login — No auth required
router.post('/login', validate(loginSchema), identityController.login);

// POST /v1/identity/register — No auth required
router.post('/register', validate(registerSchema), identityController.register);

// GET /v1/identity/profile — Auth required
router.get('/profile', requireAuth, identityController.profile);

export default router;
