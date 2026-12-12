process.env.JWT_SECRET = 'test_secret';
const mongoose = require('mongoose');
const request = require('supertest');
const app = require('../src/app');
const uri = process.env.TEST_MONGO_URI;

(uri ? describe : describe.skip)('database flow', () => {
  beforeAll(async () => { await mongoose.connect(uri); await mongoose.connection.dropDatabase(); });
  afterAll(() => mongoose.disconnect());
  const signup = async (email) => (await request(app).post('/api/auth/register').send({ name: 'T', email, password: 'password123' })).body.data.token;

  test('auth, CRUD, ownership, interviews, stats', async () => {
    const a = { Authorization: `Bearer ${await signup('a@x.com')}` };
    const b = { Authorization: `Bearer ${await signup('b@x.com')}` };
    await request(app).post('/api/auth/login').send({ email: 'a@x.com', password: 'wrong' }).expect(401);
    const made = await request(app).post('/api/applications').set(a).send({ companyName: 'Acme', jobTitle: 'Dev' }).expect(201);
    const id = made.body.data._id;
    await request(app).get(`/api/applications/${id}`).set(b).expect(404);
    await request(app).put(`/api/applications/${id}`).set(a).send({ status: 'Selected' }).expect(200);
    const list = await request(app).get('/api/applications?search=acm&status=Selected').set(a).expect(200);
    expect(list.body.data).toHaveLength(1);
    const iv = { applicationId: id, roundName: 'HR', interviewDate: '2099-01-01', interviewTime: '10:00' };
    await request(app).post('/api/interviews').set(b).send(iv).expect(404);
    const i = await request(app).post('/api/interviews').set(a).send(iv).expect(201);
    const stats = await request(app).get('/api/dashboard/stats').set(a).expect(200);
    expect(stats.body.data).toMatchObject({ total: 1, successRate: 100, conversionRate: 100 });
    await request(app).delete(`/api/interviews/${i.body.data._id}`).set(a).expect(200);
    await request(app).delete(`/api/applications/${id}`).set(a).expect(200);
  });
});
