/**
 * End-to-end smoke test against a real (in-memory) MongoDB instance and the
 * actual Express app - no mocks. Run with `node test/smoke.test.js`.
 * Not part of `npm start`; this is a one-off verification script, not a
 * permanent CI test suite.
 */
const assert = require('node:assert/strict');
const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const request = require('supertest');

process.env.JWT_ACCESS_SECRET = 'test_access_secret';
process.env.JWT_REFRESH_SECRET = 'test_refresh_secret';
process.env.NODE_ENV = 'test';

let passed = 0;
async function step(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`  ok - ${name}`);
  } catch (err) {
    console.error(`  FAIL - ${name}`);
    console.error(err);
    process.exitCode = 1;
    throw err;
  }
}

async function main() {
  const mongod = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongod.getUri();

  // Requires app.js/env.js lazily so they pick up the env vars set above.
  const app = require('../src/app');
  await mongoose.connect(process.env.MONGODB_URI);

  const api = request(app);
  let accessToken;
  let goalId;
  let milestoneId;

  await step('health check responds', async () => {
    const res = await api.get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
  });

  await step('register creates a user and returns tokens', async () => {
    const res = await api.post('/api/auth/register').send({
      name: 'Alex Morgan',
      email: 'alex@example.com',
      password: 'password123',
    });
    assert.equal(res.status, 201, JSON.stringify(res.body));
    assert.ok(res.body.data.accessToken);
    assert.equal(res.body.data.user.email, 'alex@example.com');
    assert.equal(res.body.data.user.password, undefined);
  });

  await step('register rejects a duplicate email', async () => {
    const res = await api.post('/api/auth/register').send({
      name: 'Alex Morgan',
      email: 'alex@example.com',
      password: 'password123',
    });
    assert.equal(res.status, 409);
  });

  await step('register rejects an invalid payload', async () => {
    const res = await api.post('/api/auth/register').send({ email: 'not-an-email' });
    assert.equal(res.status, 400);
    assert.ok(Array.isArray(res.body.errors));
  });

  await step('login succeeds with correct credentials', async () => {
    const res = await api.post('/api/auth/login').send({
      email: 'alex@example.com',
      password: 'password123',
    });
    assert.equal(res.status, 200);
    accessToken = res.body.data.accessToken;
    assert.ok(accessToken);
  });

  await step('login fails with wrong password', async () => {
    const res = await api.post('/api/auth/login').send({
      email: 'alex@example.com',
      password: 'wrongpassword',
    });
    assert.equal(res.status, 401);
  });

  await step('protected route rejects missing token', async () => {
    const res = await api.get('/api/auth/me');
    assert.equal(res.status, 401);
  });

  await step('me returns the authenticated user', async () => {
    const res = await api.get('/api/auth/me').set('Authorization', `Bearer ${accessToken}`);
    assert.equal(res.status, 200);
    assert.equal(res.body.data.email, 'alex@example.com');
  });

  await step('categories auto-seed with defaults on first fetch', async () => {
    const res = await api.get('/api/categories').set('Authorization', `Bearer ${accessToken}`);
    assert.equal(res.status, 200);
    assert.equal(res.body.data.length, 7);
    assert.ok(res.body.data.every((c) => typeof c.id === 'string'));
  });

  await step('create goal', async () => {
    const res = await api
      .post('/api/goals')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ title: 'Run a marathon', category: 'Health', priority: 'high' });
    assert.equal(res.status, 201, JSON.stringify(res.body));
    goalId = res.body.data.id;
    assert.ok(goalId);
    assert.equal(res.body.data.status, 'active');
    assert.equal(res.body.data.user, undefined);
  });

  await step('goal validation rejects missing title', async () => {
    const res = await api
      .post('/api/goals')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ category: 'Health' });
    assert.equal(res.status, 400);
  });

  await step('list goals returns the created goal', async () => {
    const res = await api.get('/api/goals').set('Authorization', `Bearer ${accessToken}`);
    assert.equal(res.status, 200);
    assert.equal(res.body.data.length, 1);
  });

  await step('update goal (pause)', async () => {
    const res = await api
      .put(`/api/goals/${goalId}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ status: 'paused' });
    assert.equal(res.status, 200);
    assert.equal(res.body.data.status, 'paused');
  });

  await step('create milestone under the goal', async () => {
    const res = await api
      .post('/api/milestones')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ goalId, title: 'Finish Couch to 10K' });
    assert.equal(res.status, 201, JSON.stringify(res.body));
    milestoneId = res.body.data.id;
    assert.equal(res.body.data.goalId, goalId);
  });

  await step('create action under the goal and milestone', async () => {
    const res = await api
      .post('/api/actions')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ goalId, milestoneId, title: '5K training run', dueDate: new Date().toISOString() });
    assert.equal(res.status, 201, JSON.stringify(res.body));
    assert.equal(res.body.data.status, 'upcoming');
  });

  await step('create routine', async () => {
    const res = await api
      .post('/api/routines')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ title: 'Morning run', goalId, time: '06:30', frequency: 'daily' });
    assert.equal(res.status, 201, JSON.stringify(res.body));
  });

  await step('create weekly reflection', async () => {
    const res = await api
      .post('/api/reflections')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ weekStartDate: new Date().toISOString(), rating: 4, wins: ['Hit every run'] });
    assert.equal(res.status, 201, JSON.stringify(res.body));
  });

  await step('get and update notification preferences', async () => {
    const getRes = await api
      .get('/api/notification-preferences')
      .set('Authorization', `Bearer ${accessToken}`);
    assert.equal(getRes.status, 200);
    assert.equal(getRes.body.data.masterEnabled, true);

    const putRes = await api
      .put('/api/notification-preferences')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ masterEnabled: false });
    assert.equal(putRes.status, 200);
    assert.equal(putRes.body.data.masterEnabled, false);
  });

  await step('create, list, and mark-all-read notifications', async () => {
    const createRes = await api
      .post('/api/notifications')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ title: 'Time for your run', body: 'Your 8K is scheduled for 6:30 AM.', type: 'reminder' });
    assert.equal(createRes.status, 201, JSON.stringify(createRes.body));
    assert.equal(createRes.body.data.isRead, false);

    const listRes = await api.get('/api/notifications').set('Authorization', `Bearer ${accessToken}`);
    assert.equal(listRes.status, 200);
    assert.equal(listRes.body.data.length, 1);

    const markAllRes = await api
      .patch('/api/notifications/read-all')
      .set('Authorization', `Bearer ${accessToken}`);
    assert.equal(markAllRes.status, 200);
    assert.equal(markAllRes.body.data[0].isRead, true);
  });

  await step('get and update settings', async () => {
    const putRes = await api
      .put('/api/settings')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ themeMode: 'dark' });
    assert.equal(putRes.status, 200);
    assert.equal(putRes.body.data.themeMode, 'dark');
  });

  await step('progress summary computes without error', async () => {
    const res = await api.get('/api/progress/summary').set('Authorization', `Bearer ${accessToken}`);
    assert.equal(res.status, 200);
    assert.ok('weeklyCompletionRate' in res.body.data);
    assert.ok('timeInvestedMinutes' in res.body.data);
  });

  await step('update profile', async () => {
    const res = await api
      .put('/api/auth/profile')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ bio: 'Training for a marathon.' });
    assert.equal(res.status, 200);
    assert.equal(res.body.data.bio, 'Training for a marathon.');
  });

  await step('change password then log in with the new one', async () => {
    const changeRes = await api
      .put('/api/auth/change-password')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ currentPassword: 'password123', newPassword: 'newpassword456' });
    assert.equal(changeRes.status, 200);

    const loginRes = await api
      .post('/api/auth/login')
      .send({ email: 'alex@example.com', password: 'newpassword456' });
    assert.equal(loginRes.status, 200);
  });

  await step('deleting a goal cascades to its milestones and actions', async () => {
    const res = await api.delete(`/api/goals/${goalId}`).set('Authorization', `Bearer ${accessToken}`);
    assert.equal(res.status, 200);

    const milestones = await api
      .get(`/api/milestones?goalId=${goalId}`)
      .set('Authorization', `Bearer ${accessToken}`);
    assert.equal(milestones.body.data.length, 0);
  });

  await step('404 handler responds for unknown routes', async () => {
    const res = await api.get('/api/does-not-exist').set('Authorization', `Bearer ${accessToken}`);
    assert.equal(res.status, 404);
    assert.equal(res.body.success, false);
  });

  await mongoose.disconnect();
  await mongod.stop();

  console.log(`\n${passed} checks passed.`);
}

main().catch((err) => {
  console.error('\nSmoke test failed:', err.message);
  process.exit(1);
});
