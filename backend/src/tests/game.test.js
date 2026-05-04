import request from 'supertest';
import app from '../app.js';
import mongoose from 'mongoose';
import TicketWallet from '../models/TicketWallet.js';

describe('Game API', () => {
  beforeAll(async () => {
    // Connect to a test DB or mock mongoose if needed
  });

  test('✅ Valid tickets (200) -> returns token', async () => {
    const res = await request(app)
      .post('/api/game/finish')
      .send({ ticketsWon: 200 });
    
    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.ticketsWon).toBe(200);
    expect(res.body.token).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
  });

  test('❌ Tickets = -1 -> 400 error', async () => {
    const res = await request(app)
      .post('/api/game/finish')
      .send({ ticketsWon: -1 });
    expect(res.statusCode).toBe(400);
  });

  test('❌ Tickets = "abc" -> 400 error', async () => {
    const res = await request(app)
      .post('/api/game/finish')
      .send({ ticketsWon: "abc" });
    expect(res.statusCode).toBe(400);
  });
});
