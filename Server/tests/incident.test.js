
import 'dotenv/config';

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';

import app from '../src/app.js';
import { connectDB } from '../src/config/db.js';
import Incident from '../src/models/Incident.js';

const createdIncidentIds = [];

before(async () => {
  await connectDB();
});

after(async () => {
  // Delete only records created by this test file
  if (createdIncidentIds.length > 0) {
    await Incident.deleteMany({
      _id: { $in: createdIncidentIds },
    });
  }

  await mongoose.disconnect();
});

test('Incident API integration tests', async () => {
  const uniqueToken = `test-${Date.now()}`;

  // 1. Create an incident
  const createResponse = await request(app)
    .post('/api/incidents')
    .send({
      title: `CloudOps ${uniqueToken}`,
      description: 'Automated integration test incident',
      affectedService: 'Test API',
      severity: 'Critical',
    });

  assert.equal(createResponse.status, 201);
  assert.equal(createResponse.body.data.severity, 'Critical');
  assert.equal(createResponse.body.data.status, 'Open');

  const incidentId = createResponse.body.data._id;
  createdIncidentIds.push(incidentId);

  // 2. Fetch the incident by ID
  const getResponse = await request(app)
    .get(`/api/incidents/${incidentId}`);

  assert.equal(getResponse.status, 200);
  assert.equal(getResponse.body.data._id, incidentId);

  // 3. Search for the incident
  const searchResponse = await request(app)
    .get('/api/incidents')
    .query({ q: uniqueToken });

  assert.equal(searchResponse.status, 200);
  assert.ok(
    searchResponse.body.data.some(
      (incident) => incident._id === incidentId
    )
  );

  // 4. Reject an invalid pagination value
  const paginationResponse = await request(app)
    .get('/api/incidents')
    .query({ page: 0 });

  assert.equal(paginationResponse.status, 400);

  // 5. Reject an invalid severity
  const validationResponse = await request(app)
    .post('/api/incidents')
    .send({
      title: 'Invalid test incident',
      description: 'This should fail validation',
      affectedService: 'Test API',
      severity: 'Urgent',
    });

  assert.equal(validationResponse.status, 400);

  // 6. Reject an invalid incident ID
  const invalidIdResponse = await request(app)
    .get('/api/incidents/123');

  assert.equal(invalidIdResponse.status, 400);

  // 7. Update the incident
  const updateResponse = await request(app)
    .patch(`/api/incidents/${incidentId}`)
    .send({ status: 'Investigating' });

  assert.equal(updateResponse.status, 200);
  assert.equal(updateResponse.body.data.status, 'Investigating');

  // 8. Reject malformed JSON
  const malformedJsonResponse = await request(app)
    .post('/api/incidents')
    .set('Content-Type', 'application/json')
    .send('{"title":');

  assert.equal(malformedJsonResponse.status, 400);
  assert.equal(
    malformedJsonResponse.body.message,
    'Malformed JSON request body'
  );

  // 9. Delete the incident
  const deleteResponse = await request(app)
    .delete(`/api/incidents/${incidentId}`);

  assert.equal(deleteResponse.status, 200);

  // 10. Confirm the incident no longer exists
  const deletedResponse = await request(app)
    .get(`/api/incidents/${incidentId}`);

  assert.equal(deletedResponse.status, 404);
});
