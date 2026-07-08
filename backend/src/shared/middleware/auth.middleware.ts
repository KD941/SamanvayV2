import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';

// ─── Token-to-User Mapping (Dev Mode) ──────────────────────────
// In production, these would be verified JWTs from AWS Cognito.
// For development, we use deterministic fake tokens.

interface AuthenticatedUser {
  userId: string;
  email: string;
  role: 'BUYER' | 'VENDOR' | 'ADMIN';
  name: string;
}

const FAKE_TOKENS: Record<string, AuthenticatedUser> = {
  'fake-buyer-token': {
    userId: 'USR-2201',
    email: 'buyer@samanvay.com',
    role: 'BUYER',
    name: 'Rajesh Procurement',
  },
  'fake-vendor-token': {
    userId: 'USR-3301',
    email: 'vendor@samanvay.com',
    role: 'VENDOR',
    name: 'Amit Industrial Supplies',
  },
  'fake-admin-token': {
    userId: 'USR-0001',
    email: 'admin@samanvay.com',
    role: 'ADMIN',
    name: 'Platform Admin',
  },
};

// Extend Express Request to include user
declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

/**
 * Authentication middleware.
 * Validates Bearer token and attaches user to request.
 */
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      error: 'Unauthorized',
      message: 'Missing or invalid Authorization header. Expected: Bearer <token>',
    });
    return;
  }

  const token = authHeader.split(' ')[1];

  // Dev mode: look up fake tokens
  const user = FAKE_TOKENS[token];
  if (!user) {
    logger.warn('Authentication failed: invalid token', { token: token.substring(0, 10) + '...' });
    res.status(401).json({
      error: 'Unauthorized',
      message: 'Invalid or expired token.',
    });
    return;
  }

  req.user = user;
  next();
}

/**
 * Role-based authorization middleware.
 * Must be used after requireAuth.
 */
export function requireRole(...roles: Array<'BUYER' | 'VENDOR' | 'ADMIN'>) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        error: 'Unauthorized',
        message: 'Authentication required.',
      });
      return;
    }

    if (!roles.includes(req.user.role)) {
      logger.warn('Authorization failed: insufficient role', {
        userId: req.user.userId,
        role: req.user.role,
        requiredRoles: roles,
      });
      res.status(403).json({
        error: 'Forbidden',
        message: `This action requires one of the following roles: ${roles.join(', ')}`,
      });
      return;
    }

    next();
  };
}
