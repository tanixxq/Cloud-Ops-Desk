
import 'dotenv/config';

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import mongoose from 'mongoose';
import request from 'supertest';

import app from '../src/app.js';
import { connectDB } from '../src/config/db.js';
import Incident from '../src/models/Incident.js';
import User from '../src/models/User.js';

const createdIncidentIds = [];
const testEmails = [];
const uniqueToken = randomUUID();

before(async () => {
  await connectDB();
});

after(async () => {
  if (mongoose.connection.readyState === 1) {
    // Clean up only test records
    if (createdIncidentIds.length > 0) {
      await Incident.deleteMany({
        _id: { $in: createdIncidentIds },
      });
    }

    if (testEmails.length > 0) {
      await User.deleteMany({
        email: { $in: testEmails },
      });
    }

    await mongoose.disconnect();
  }
});

test('Authentication and incident ownership integration tests', async () => {
  // --------------------------------------------------
  // 1. Register User A
  // --------------------------------------------------
  const emailA = `user-a-${uniqueToken}@cloudops.test`;
  testEmails.push(emailA);

  const registerA = await request(app)
    .post('/api/auth/register')
    .send({
      name: 'Test User A',
      email: emailA,
      password: 'SecurePass123',
    });

  assert.equal(registerA.status, 201);
  assert.ok(registerA.body.token);

  const tokenA = registerA.body.token;
  const userAId = registerA.body.data.user.id;

  // --------------------------------------------------
  // 2. Reject duplicate registration
  // --------------------------------------------------
  const duplicateResponse = await request(app)
    .post('/api/auth/register')
    .send({
      name: 'Test User A',
      email: emailA,
      password: 'SecurePass123',
    });

  assert.equal(duplicateResponse.status, 409);

  // --------------------------------------------------
  // 3. Register User B
  // --------------------------------------------------
  const emailB = `user-b-${uniqueToken}@cloudops.test`;
  testEmails.push(emailB);

  const registerB = await request(app)
    .post('/api/auth/register')
    .send({
      name: 'Test User B',
      email: emailB,
      password: 'SecurePass456',
    });

  assert.equal(registerB.status, 201);
  assert.ok(registerB.body.token);

  const tokenB = registerB.body.token;

  // --------------------------------------------------
  // 4. Test successful login
  // --------------------------------------------------
  const loginResponse = await request(app)
    .post('/api/auth/login')
    .send({
      email: emailA,
      password: 'SecurePass123',
    });

  assert.equal(loginResponse.status, 200);
  assert.ok(loginResponse.body.token);

  // --------------------------------------------------
  // 5. Reject incorrect password
  // --------------------------------------------------
  const wrongPasswordResponse = await request(app)
    .post('/api/auth/login')
    .send({
      email: emailA,
      password: 'WrongPassword123',
    });

  assert.equal(wrongPasswordResponse.status, 401);

  // --------------------------------------------------
  // 6. Reject requests without a token
  // --------------------------------------------------
  const unauthenticatedResponse = await request(app)
    .get('/api/incidents');

  assert.equal(unauthenticatedResponse.status, 401);

  // --------------------------------------------------
  // 7. Reject an invalid token
  // --------------------------------------------------
  const invalidTokenResponse = await request(app)
    .get('/api/incidents')
    .set('Authorization', 'Bearer invalid-token');

  assert.equal(invalidTokenResponse.status, 401);

  // --------------------------------------------------
  // 8. User A creates an incident
  // --------------------------------------------------
  const createResponse = await request(app)
    .post('/api/incidents')
    .set('Authorization', `Bearer ${tokenA}`)
    .send({
      title: `Test Incident ${uniqueToken}`,
      description: 'Automated ownership integration test',
      affectedService: 'Test API',
      severity: 'Critical',
    });

  assert.equal(createResponse.status, 201);
  assert.equal(createResponse.body.data.user, userAId);

  const incidentId = createResponse.body.data._id;
  createdIncidentIds.push(incidentId);

  // --------------------------------------------------
  // 9. User A can see their incident
  // --------------------------------------------------
  const userAList = await request(app)
    .get('/api/incidents')
    .set('Authorization', `Bearer ${tokenA}`);

  assert.equal(userAList.status, 200);
  assert.ok(
    userAList.body.data.some(
      (incident) => incident._id === incidentId
    )
  );

  // --------------------------------------------------
  // 10. User B cannot see User A's incident
  // --------------------------------------------------
  const userBList = await request(app)
    .get('/api/incidents')
    .set('Authorization', `Bearer ${tokenB}`);

  assert.equal(userBList.status, 200);
  assert.ok(
    !userBList.body.data.some(
      (incident) => incident._id === incidentId
    )
  );

  // --------------------------------------------------
  // 11. User B cannot retrieve User A's incident
  // --------------------------------------------------
  const userBGet = await request(app)
    .get(`/api/incidents/${incidentId}`)
    .set('Authorization', `Bearer ${tokenB}`);

  assert.equal(userBGet.status, 404);

  // --------------------------------------------------
  // 12. User B cannot update User A's incident
  // --------------------------------------------------
  const userBUpdate = await request(app)
    .patch(`/api/incidents/${incidentId}`)
    .set('Authorization', `Bearer ${tokenB}`)
    .send({ status: 'Resolved' });

  assert.equal(userBUpdate.status, 404);

  // --------------------------------------------------
  // 13. User B cannot delete User A's incident
  // --------------------------------------------------
  const userBDelete = await request(app)
    .delete(`/api/incidents/${incidentId}`)
    .set('Authorization', `Bearer ${tokenB}`);

  assert.equal(userBDelete.status, 404);

  // --------------------------------------------------
  // 14. User A can update their incident
  // --------------------------------------------------
  const userAUpdate = await request(app)
    .patch(`/api/incidents/${incidentId}`)
    .set('Authorization', `Bearer ${tokenA}`)
    .send({ status: 'Investigating' });

  assert.equal(userAUpdate.status, 200);
  assert.equal(userAUpdate.body.data.status, 'Investigating');

  // --------------------------------------------------
  // 15. User A can delete their incident
  // --------------------------------------------------
  const userADelete = await request(app)
    .delete(`/api/incidents/${incidentId}`)
    .set('Authorization', `Bearer ${tokenA}`);

  assert.equal(userADelete.status, 200);

  // Remove from cleanup list because it has already been deleted
  createdIncidentIds.splice(
    createdIncidentIds.indexOf(incidentId),
    1
  );

  // --------------------------------------------------
  // 16. Deleted incident cannot be retrieved
  // --------------------------------------------------
  const deletedResponse = await request(app)
    .get(`/api/incidents/${incidentId}`)
    .set('Authorization', `Bearer ${tokenA}`);

  assert.equal(deletedResponse.status, 404);
});
