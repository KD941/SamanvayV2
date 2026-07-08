import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';

import logger from './shared/utils/logger';
import { errorHandler, notFoundHandler } from './shared/middleware/error-handler';
import { swaggerSpec } from './docs/swagger';

// Module routes
import identityRoutes from './modules/identity/identity.routes';
import catalogRoutes from './modules/catalog/catalog.routes';
import tenderRoutes from './modules/tender/tender.routes';
import ordersRoutes from './modules/orders/orders.routes';

// ─── Express App ────────────────────────────────────────────────

const app = express();

// ─── Security Middleware ────────────────────────────────────────

// Helmet — security headers
app.use(helmet({
  contentSecurityPolicy: false, // Disable for Swagger UI
  crossOriginEmbedderPolicy: false,
}));

// CORS
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000').split(',');
app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too Many Requests',
    message: 'Rate limit exceeded. Please try again in 15 minutes.',
  },
});
app.use(limiter);

// ─── Body Parsing ───────────────────────────────────────────────

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ─── Request Logging ────────────────────────────────────────────

app.use((req, _res, next) => {
  logger.info(`${req.method} ${req.path}`, {
    query: Object.keys(req.query).length ? req.query : undefined,
    ip: req.ip,
  });
  next();
});

// ─── Health Check ───────────────────────────────────────────────

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0',
    ai_models: {
      M1: 'Vendor Match Scorer',
      M2: 'Bid Evaluation Engine',
      M3: 'Predictive Maintenance',
      M4: 'Fraud & Anomaly Detector',
      M5: 'Dynamic Pricing Advisor',
      M6: 'Procurement Risk Scorer',
      M7: 'Product Recommender',
    },
  });
});

// ─── API Documentation ─────────────────────────────────────────

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: 'Samanvay API Docs',
  customCss: '.swagger-ui .topbar { display: none }',
  swaggerOptions: {
    persistAuthorization: true,
    displayRequestDuration: true,
  },
}));

// ─── API Routes ─────────────────────────────────────────────────

app.use('/v1/identity', identityRoutes);
app.use('/v1/catalog', catalogRoutes);
app.use('/v1/tender', tenderRoutes);
app.use('/v1/orders', ordersRoutes);

// ─── Error Handling ─────────────────────────────────────────────

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
