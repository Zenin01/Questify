// Basic Jest tests for authController using supertest.
// Requires dev dependencies: jest, supertest, mongodb-memory-server (optional).

const request = require('supertest');
const express = require('express');

const authRoutes = require('../../routes/auth');

function createTestApp() {
  const app = express();
  app.use(express.json());
  app.use('/api/auth', authRoutes);
  return app;
}

describe('authController', () => {
  let app;

  beforeAll(() => {
    app = createTestApp();
  });

  it('rejects signup with missing fields', async () => {
    const res = await request(app).post('/api/auth/signup').send({ email: 'test@example.com' });
    expect(res.statusCode).toBe(400);
  });

  // NOTE: For a full test, spin up an in-memory MongoDB and assert user is created.
});
