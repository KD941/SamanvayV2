/**
 * OpenAPI 3.0 specification for Samanvay API.
 */
export const swaggerSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Samanvay Industrial Intelligence Hub — API',
    version: '1.0.0',
    description: 'B2B SaaS platform for industrial machinery lifecycle management, powered by 7 AI decision models running on AMD Instinct™ MI300X GPUs with Hugging Face Transformers.',
    contact: {
      name: 'Samanvay Team',
      email: 'api@samanvay.com',
    },
  },
  servers: [
    { url: 'http://localhost:3001', description: 'Development' },
    { url: 'https://api.samanvay.com', description: 'Production' },
  ],
  tags: [
    { name: 'System', description: 'Health and status endpoints' },
    { name: 'Identity', description: 'Authentication and user management' },
    { name: 'Catalog', description: 'Machine catalog, AI search, recommendations, and pricing' },
    { name: 'Tender', description: 'Digital tendering and bid management' },
    { name: 'Orders', description: 'Order management, telemetry, and predictive maintenance' },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Dev tokens: `fake-buyer-token`, `fake-vendor-token`, `fake-admin-token`',
      },
    },
    schemas: {
      Error: {
        type: 'object',
        properties: {
          error: { type: 'string' },
          message: { type: 'string' },
          requestId: { type: 'string' },
        },
      },
      Machine: {
        type: 'object',
        properties: {
          id: { type: 'string', example: 'MCH-1001' },
          name: { type: 'string', example: 'VMC 5-Axis Precision Pro' },
          category: { type: 'string', example: 'VMC Machines' },
          manufacturer: { type: 'string', example: 'Makino' },
          price: { type: 'number', example: 3200000 },
          specs: { type: 'object' },
          certifications: { type: 'array', items: { type: 'string' } },
          rating: { type: 'number', example: 4.8 },
          inStock: { type: 'boolean' },
        },
      },
      Tender: {
        type: 'object',
        properties: {
          id: { type: 'string', example: 'TND-1001' },
          title: { type: 'string' },
          machine_type: { type: 'string' },
          budget_max: { type: 'number' },
          deadline: { type: 'string', format: 'date-time' },
          status: { type: 'string', enum: ['OPEN', 'CLOSED', 'EVALUATED', 'AWARDED'] },
          bid_count: { type: 'number' },
        },
      },
      Order: {
        type: 'object',
        properties: {
          id: { type: 'string', example: 'ORD-8001' },
          machine_id: { type: 'string' },
          quantity: { type: 'number' },
          total_price: { type: 'number' },
          status: { type: 'string', enum: ['PENDING', 'RISK_REVIEW', 'CONFIRMED', 'BLOCKED', 'SHIPPED', 'DELIVERED'] },
          risk_assessment: { type: 'object' },
        },
      },
    },
  },
  paths: {
    '/health': {
      get: {
        tags: ['System'],
        summary: 'Health check',
        responses: {
          200: {
            description: 'Server is healthy',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'ok' },
                    timestamp: { type: 'string' },
                    uptime: { type: 'number' },
                    environment: { type: 'string' },
                  },
                },
              },
            },
          },
        },
      },
    },
    // ── Identity ──
    '/v1/identity/login': {
      post: {
        tags: ['Identity'],
        summary: 'Login with email/password/role',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password', 'role'],
                properties: {
                  email: { type: 'string', format: 'email', example: 'buyer@samanvay.com' },
                  password: { type: 'string', example: 'test123' },
                  role: { type: 'string', enum: ['BUYER', 'VENDOR', 'ADMIN'] },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Login successful, returns JWT token' },
          400: { description: 'Validation error' },
        },
      },
    },
    '/v1/identity/register': {
      post: {
        tags: ['Identity'],
        summary: 'Register new user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password', 'name', 'role'],
                properties: {
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string', minLength: 6 },
                  name: { type: 'string' },
                  role: { type: 'string', enum: ['BUYER', 'VENDOR', 'ADMIN'] },
                  company: { type: 'string' },
                  phone: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'User registered successfully' },
          400: { description: 'Validation error' },
          409: { description: 'Email already exists' },
        },
      },
    },
    '/v1/identity/profile': {
      get: {
        tags: ['Identity'],
        summary: 'Get authenticated user profile',
        security: [{ BearerAuth: [] }],
        responses: {
          200: { description: 'User profile' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    // ── Catalog ──
    '/v1/catalog/machines': {
      get: {
        tags: ['Catalog'],
        summary: 'List machines',
        parameters: [
          { name: 'category', in: 'query', schema: { type: 'string' } },
          { name: 'minPrice', in: 'query', schema: { type: 'number' } },
          { name: 'maxPrice', in: 'query', schema: { type: 'number' } },
          { name: 'inStock', in: 'query', schema: { type: 'boolean' } },
          { name: 'search', in: 'query', schema: { type: 'string' } },
        ],
        responses: {
          200: { description: 'List of machines' },
        },
      },
    },
    '/v1/catalog/machines/{id}': {
      get: {
        tags: ['Catalog'],
        summary: 'Get machine by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: {
          200: { description: 'Machine details' },
          404: { description: 'Machine not found' },
        },
      },
    },
    '/v1/catalog/search': {
      post: {
        tags: ['Catalog'],
        summary: 'AI vendor matching (Model M1)',
        description: 'Uses BAAI/bge-large-en-v1.5 + cross-encoder to find the best-matching vendors.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['machine_type'],
                properties: {
                  machine_type: { type: 'string', example: 'VMC 5-axis' },
                  specs: { type: 'object' },
                  delivery_location: { type: 'string' },
                  budget_range: { type: 'array', items: { type: 'number' } },
                  required_certifications: { type: 'array', items: { type: 'string' } },
                  timeline_days: { type: 'number' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'AI-ranked vendor list' },
        },
      },
    },
    '/v1/catalog/recommendations': {
      get: {
        tags: ['Catalog'],
        summary: 'AI product recommendations (Model M7)',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'context', in: 'query', schema: { type: 'string' } },
        ],
        responses: {
          200: { description: 'Personalized recommendations' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/v1/catalog/pricing/{productId}': {
      get: {
        tags: ['Catalog'],
        summary: 'Dynamic pricing advisor (Model M5)',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'productId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: {
          200: { description: 'Price band recommendation' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    // ── Tender ──
    '/v1/tender': {
      get: {
        tags: ['Tender'],
        summary: 'List tenders',
        parameters: [
          { name: 'status', in: 'query', schema: { type: 'string', enum: ['OPEN', 'CLOSED', 'EVALUATED', 'AWARDED'] } },
        ],
        responses: { 200: { description: 'List of tenders' } },
      },
      post: {
        tags: ['Tender'],
        summary: 'Create tender',
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['title', 'description', 'machine_type', 'budget_max', 'deadline'],
                properties: {
                  title: { type: 'string' },
                  description: { type: 'string' },
                  machine_type: { type: 'string' },
                  specs: { type: 'object' },
                  budget_max: { type: 'number' },
                  deadline: { type: 'string', format: 'date-time' },
                  required_certifications: { type: 'array', items: { type: 'string' } },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Tender created' },
          401: { description: 'Unauthorized' },
          403: { description: 'Forbidden — requires BUYER or ADMIN role' },
        },
      },
    },
    '/v1/tender/{id}': {
      get: {
        tags: ['Tender'],
        summary: 'Get tender with bids',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: {
          200: { description: 'Tender details with bids' },
          404: { description: 'Tender not found' },
        },
      },
    },
    '/v1/tender/{id}/bids': {
      post: {
        tags: ['Tender'],
        summary: 'Submit bid (includes M4 fraud check)',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['vendor_id', 'amount', 'delivery_days'],
                properties: {
                  vendor_id: { type: 'string' },
                  amount: { type: 'number' },
                  delivery_days: { type: 'number' },
                  warranty_months: { type: 'number' },
                  spec_sheet: { type: 'object' },
                  notes: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Bid submitted (with fraud screening result)' },
          400: { description: 'Tender closed or deadline passed' },
          403: { description: 'Bid blocked by fraud detection or insufficient role' },
        },
      },
    },
    '/v1/tender/{id}/evaluate': {
      post: {
        tags: ['Tender'],
        summary: 'AI bid evaluation (Model M2)',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: {
          200: { description: 'Evaluation results with winning bid recommendation' },
          400: { description: 'No bids to evaluate' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    // ── Orders ──
    '/v1/orders': {
      get: {
        tags: ['Orders'],
        summary: 'List orders',
        security: [{ BearerAuth: [] }],
        responses: {
          200: { description: 'List of orders' },
          401: { description: 'Unauthorized' },
        },
      },
      post: {
        tags: ['Orders'],
        summary: 'Place order (includes M6 risk scoring)',
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['machineId', 'quantity'],
                properties: {
                  machineId: { type: 'string', example: 'MCH-1001' },
                  quantity: { type: 'number', example: 1 },
                  delivery_address: { type: 'string' },
                  notes: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Order placed (with risk assessment)' },
          401: { description: 'Unauthorized' },
          422: { description: 'Order blocked due to high risk' },
        },
      },
    },
    '/v1/orders/telemetry/{machineId}': {
      get: {
        tags: ['Orders'],
        summary: 'Get sensor telemetry data',
        parameters: [
          { name: 'machineId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: {
          200: { description: '60-minute telemetry data points' },
          404: { description: 'Machine not found' },
        },
      },
    },
    '/v1/orders/maintenance/{machineId}': {
      get: {
        tags: ['Orders'],
        summary: 'Predictive maintenance (Model M3)',
        parameters: [
          { name: 'machineId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: {
          200: { description: 'Maintenance urgency assessment' },
          404: { description: 'Machine not found' },
        },
      },
    },
  },
};
