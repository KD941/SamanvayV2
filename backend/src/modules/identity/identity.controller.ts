import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import logger from '../../shared/utils/logger';
import { LoginInput, RegisterInput } from './identity.schema';

// ─── In-Memory User Store (Dev) ────────────────────────────────

interface User {
  userId: string;
  email: string;
  name: string;
  role: 'BUYER' | 'VENDOR' | 'ADMIN';
  company?: string;
  phone?: string;
  createdAt: string;
}

const users: Map<string, User> = new Map([
  ['buyer@samanvay.com', {
    userId: 'USR-2201',
    email: 'buyer@samanvay.com',
    name: 'Rajesh Procurement',
    role: 'BUYER',
    company: 'Tata Industrial Solutions',
    phone: '+91-9876543210',
    createdAt: '2026-01-15T10:00:00Z',
  }],
  ['vendor@samanvay.com', {
    userId: 'USR-3301',
    email: 'vendor@samanvay.com',
    name: 'Amit Industrial Supplies',
    role: 'VENDOR',
    company: 'Amit Machinery Pvt Ltd',
    phone: '+91-9876543211',
    createdAt: '2026-02-20T10:00:00Z',
  }],
  ['admin@samanvay.com', {
    userId: 'USR-0001',
    email: 'admin@samanvay.com',
    name: 'Platform Admin',
    role: 'ADMIN',
    company: 'Samanvay Technologies',
    createdAt: '2025-12-01T10:00:00Z',
  }],
]);

// Token mapping (dev mode)
const TOKEN_MAP: Record<string, string> = {
  BUYER: 'fake-buyer-token',
  VENDOR: 'fake-vendor-token',
  ADMIN: 'fake-admin-token',
};

// ─── Controller ─────────────────────────────────────────────────

export const identityController = {
  /**
   * POST /v1/identity/login
   * Authenticate user and return JWT token.
   */
  login(req: Request, res: Response): void {
    const { email, password, role } = req.body as LoginInput;

    // In dev mode, accept any password and match by email or role
    const user = users.get(email);

    if (!user) {
      // Dev fallback: create a session for any email with the specified role
      const token = TOKEN_MAP[role];
      logger.info('Login successful (dev mode — new user)', { email, role });

      res.json({
        token,
        user: {
          userId: `USR-${Date.now().toString(36)}`,
          email,
          name: email.split('@')[0],
          role,
        },
        expiresIn: '24h',
      });
      return;
    }

    const token = TOKEN_MAP[user.role];
    logger.info('Login successful', { email, role: user.role });

    res.json({
      token,
      user: {
        userId: user.userId,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      expiresIn: '24h',
    });
  },

  /**
   * POST /v1/identity/register
   * Register a new user account.
   */
  register(req: Request, res: Response): void {
    const { email, name, role, company, phone } = req.body as RegisterInput;

    if (users.has(email)) {
      res.status(409).json({
        error: 'Conflict',
        message: 'A user with this email already exists.',
      });
      return;
    }

    const newUser: User = {
      userId: `USR-${uuidv4().substring(0, 4).toUpperCase()}`,
      email,
      name,
      role,
      company,
      phone,
      createdAt: new Date().toISOString(),
    };

    users.set(email, newUser);
    logger.info('User registered', { userId: newUser.userId, email, role });

    res.status(201).json({
      message: 'User registered successfully.',
      user: {
        userId: newUser.userId,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
      },
      token: TOKEN_MAP[role],
    });
  },

  /**
   * GET /v1/identity/profile
   * Get authenticated user's profile.
   */
  profile(req: Request, res: Response): void {
    const authUser = req.user!;
    const fullUser = Array.from(users.values()).find(u => u.userId === authUser.userId);

    res.json({
      user: fullUser || {
        userId: authUser.userId,
        email: authUser.email,
        name: authUser.name,
        role: authUser.role,
      },
    });
  },
};
