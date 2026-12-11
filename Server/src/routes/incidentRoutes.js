
import express from 'express';

import {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident,
  getIncidentStats,
} from '../controllers/incidentController.js';

import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// All incident routes require authentication
router.use(protect);

router.route('/')
  .post(createIncident)
  .get(getIncidents);

router.get('/stats', getIncidentStats);

router.route('/:id')
  .get(getIncidentById)
  .patch(updateIncident)
  .delete(deleteIncident);

export default router;
