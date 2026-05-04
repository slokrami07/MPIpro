import request from 'supertest';
import app from '../app.js';
import TicketWallet from '../models/TicketWallet.js';

describe('Ticket API', () => {
  let testToken;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/game/finish')
      .send({ ticketsWon: 300 });
    testToken = res.body.token;
  });

  test('✅ Valid token that exists', async () => {
    const res = await request(app).get(`/api/ticket/claim/${testToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.tickets).toBe(300);
    expect(res.body.isViewed).toBe(false);
  });

  test('❌ Token that doesn\'t exist', async () => {
    const res = await request(app).get(`/api/ticket/claim/00000000-0000-0000-0000-000000000000`);
    expect(res.statusCode).toBe(404);
  });

  test('✅ markViewed updates status', async () => {
    await request(app).post(`/api/ticket/mark-viewed/${testToken}`);
    const res = await request(app).get(`/api/ticket/claim/${testToken}`);
    expect(res.body.isViewed).toBe(true);
  });
});
