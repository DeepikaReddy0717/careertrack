process.env.JWT_SECRET = 'test_secret';
const request = require('supertest');
const app = require('../src/app');

test('protected route needs a token', async () => {
  expect((await request(app).get('/api/applications')).status).toBe(401);
});
test('invalid token is rejected', async () => {
  const res = await request(app).get('/api/dashboard/stats').set('Authorization', 'Bearer bad');
  expect(res.status).toBe(401);
});
test('registration is validated', async () => {
  const res = await request(app).post('/api/auth/register').send({ email: 'x', password: '1' });
  expect(res.status).toBe(422);
});
