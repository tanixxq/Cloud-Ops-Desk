
import express from 'express';

import {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident,
} from '../controllers/incidentController.js';

const router = express.Router();

router.route('/')
  .post(createIncident)
  .get(getIncidents);

router.route('/:id')
  .get(getIncidentById)
  .patch(updateIncident)
  .delete(deleteIncident);

export default router;
