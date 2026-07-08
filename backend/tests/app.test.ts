import request from 'supertest';
import app from '../src/app';

describe('Samanvay API', () => {

  // ─── Health Check ───────────────────────────────────────────
  describe('GET /health', () => {
    it('should return 200 with status ok', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ok');
      expect(res.body).toHaveProperty('timestamp');
      expect(res.body).toHaveProperty('uptime');
      expect(res.body).toHaveProperty('ai_models');
    });
  });

  // ─── Security Headers ──────────────────────────────────────
  describe('Security Headers', () => {
    it('should set Helmet security headers', async () => {
      const res = await request(app).get('/health');
      expect(res.headers).toHaveProperty('x-content-type-options');
      expect(res.headers['x-content-type-options']).toBe('nosniff');
    });
  });

  // ─── 404 Handler ────────────────────────────────────────────
  describe('404 Handler', () => {
    it('should return 404 for unknown routes', async () => {
      const res = await request(app).get('/v1/nonexistent');
      expect(res.status).toBe(404);
      expect(res.body.error).toBe('Not Found');
    });
  });

  // ─── Identity Module ───────────────────────────────────────
  describe('Identity (/v1/identity)', () => {
    it('POST /login should return token for valid credentials', async () => {
      const res = await request(app)
        .post('/v1/identity/login')
        .send({ email: 'buyer@samanvay.com', password: 'test123', role: 'BUYER' });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('token');
      expect(res.body.token).toBe('fake-buyer-token');
      expect(res.body.user.role).toBe('BUYER');
    });

    it('POST /login should reject invalid input', async () => {
      const res = await request(app)
        .post('/v1/identity/login')
        .send({ email: 'not-an-email', password: 'x' });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('Validation Error');
    });

    it('POST /register should create a new user', async () => {
      const res = await request(app)
        .post('/v1/identity/register')
        .send({
          email: 'newuser@example.com',
          password: 'password123',
          name: 'Test User',
          role: 'BUYER',
        });

      expect(res.status).toBe(201);
      expect(res.body.user).toHaveProperty('userId');
    });

    it('GET /profile should require auth', async () => {
      const res = await request(app).get('/v1/identity/profile');
      expect(res.status).toBe(401);
    });

    it('GET /profile should return user with valid token', async () => {
      const res = await request(app)
        .get('/v1/identity/profile')
        .set('Authorization', 'Bearer fake-buyer-token');

      expect(res.status).toBe(200);
      expect(res.body.user).toHaveProperty('userId');
      expect(res.body.user).toHaveProperty('role');
    });
  });

  // ─── Catalog Module ────────────────────────────────────────
  describe('Catalog (/v1/catalog)', () => {
    it('GET /machines should return machine list', async () => {
      const res = await request(app).get('/v1/catalog/machines');
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('machines');
      expect(res.body.machines.length).toBeGreaterThan(0);
      expect(res.body).toHaveProperty('total');
    });

    it('GET /machines/:id should return a specific machine', async () => {
      const res = await request(app).get('/v1/catalog/machines/MCH-1001');
      expect(res.status).toBe(200);
      expect(res.body.machine.id).toBe('MCH-1001');
      expect(res.body.machine).toHaveProperty('name');
      expect(res.body.machine).toHaveProperty('price');
    });

    it('GET /machines/:id should 404 for unknown ID', async () => {
      const res = await request(app).get('/v1/catalog/machines/MCH-9999');
      expect(res.status).toBe(404);
    });

    it('POST /search should return AI vendor matches', async () => {
      const res = await request(app)
        .post('/v1/catalog/search')
        .send({ machine_type: 'VMC 5-axis' });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('ai_results');
      expect(res.body.ai_results).toHaveProperty('ranked_vendors');
    });

    it('GET /recommendations should require auth', async () => {
      const res = await request(app).get('/v1/catalog/recommendations');
      expect(res.status).toBe(401);
    });

    it('GET /recommendations should return AI recommendations', async () => {
      const res = await request(app)
        .get('/v1/catalog/recommendations')
        .set('Authorization', 'Bearer fake-buyer-token');

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('recommendations');
    });
  });

  // ─── Tender Module ─────────────────────────────────────────
  describe('Tender (/v1/tender)', () => {
    it('GET / should return tender list', async () => {
      const res = await request(app).get('/v1/tender');
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('tenders');
      expect(res.body.tenders.length).toBeGreaterThan(0);
    });

    it('GET /:id should return tender with bids', async () => {
      const res = await request(app).get('/v1/tender/TND-1001');
      expect(res.status).toBe(200);
      expect(res.body.tender.id).toBe('TND-1001');
      expect(res.body.tender).toHaveProperty('bids');
    });

    it('POST / should require BUYER or ADMIN role', async () => {
      const res = await request(app)
        .post('/v1/tender')
        .set('Authorization', 'Bearer fake-vendor-token')
        .send({
          title: 'Test Tender',
          description: 'A test tender for machines',
          machine_type: 'CNC',
          budget_max: 5000000,
          deadline: '2026-12-31T23:59:59Z',
        });

      expect(res.status).toBe(403);
    });

    it('POST /:id/evaluate should return AI evaluation', async () => {
      const res = await request(app)
        .post('/v1/tender/TND-1001/evaluate')
        .set('Authorization', 'Bearer fake-buyer-token');

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('evaluation');
      expect(res.body.evaluation).toHaveProperty('recommendation');
    });
  });

  // ─── Orders Module ─────────────────────────────────────────
  describe('Orders (/v1/orders)', () => {
    it('GET / should require auth', async () => {
      const res = await request(app).get('/v1/orders');
      expect(res.status).toBe(401);
    });

    it('GET / should return orders for authenticated buyer', async () => {
      const res = await request(app)
        .get('/v1/orders')
        .set('Authorization', 'Bearer fake-buyer-token');

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('orders');
    });

    it('POST / should place order with risk scoring', async () => {
      const res = await request(app)
        .post('/v1/orders')
        .set('Authorization', 'Bearer fake-buyer-token')
        .send({ machineId: 'MCH-1001', quantity: 1 });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('order');
      expect(res.body.order).toHaveProperty('risk_assessment');
    });

    it('GET /telemetry/:machineId should return sensor data', async () => {
      const res = await request(app).get('/v1/orders/telemetry/MCH-1001');
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('data_points');
      expect(res.body.data_points.length).toBe(60);
    });

    it('GET /maintenance/:machineId should return AI prediction', async () => {
      const res = await request(app).get('/v1/orders/maintenance/MCH-1001');
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('maintenance');
      expect(res.body.maintenance).toHaveProperty('urgency');
      expect(res.body.maintenance).toHaveProperty('predicted_failure_type');
    });
  });
});
