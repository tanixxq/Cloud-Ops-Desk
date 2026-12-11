
import mongoose from 'mongoose';
import Incident from '../models/Incident.js';

// Fields clients are allowed to create or update
const allowedFields = [
  'title',
  'description',
  'affectedService',
  'severity',
  'status',
];

const validStatuses = ['Open', 'Investigating', 'Resolved'];
const validSeverities = ['Low', 'Medium', 'High', 'Critical'];

const pickAllowedFields = (body = {}) => {
  const data = {};

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return data;
  }

  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      data[field] = body[field];
    }
  }

  return data;
};

// CREATE incident
export const createIncident = async (req, res) => {
  const incidentData = pickAllowedFields(req.body);

  const incident = await Incident.create({
    ...incidentData,
    user: req.user._id,
  });

  res.status(201).json({
    status: 'success',
    data: incident,
  });
};

// GET all incidents belonging to the logged-in user
export const getIncidents = async (req, res) => {
  const { status, severity, q } = req.query;

  const page =
    req.query.page === undefined ? 1 : Number(req.query.page);

  const limit =
    req.query.limit === undefined ? 20 : Number(req.query.limit);

  if (
    !Number.isInteger(page) ||
    !Number.isInteger(limit) ||
    page < 1 ||
    limit < 1 ||
    limit > 100
  ) {
    return res.status(400).json({
      status: 'fail',
      message: 'Page must be positive and limit must be between 1 and 100',
    });
  }

  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({
      status: 'fail',
      message: 'Invalid incident status filter',
    });
  }

  if (severity && !validSeverities.includes(severity)) {
    return res.status(400).json({
      status: 'fail',
      message: 'Invalid incident severity filter',
    });
  }

  const filter = {
    user: req.user._id,
  };

  if (status) filter.status = status;
  if (severity) filter.severity = severity;

  if (q !== undefined) {
    if (typeof q !== 'string' || q.length > 100) {
      return res.status(400).json({
        status: 'fail',
        message: 'Search query must be a string of at most 100 characters',
      });
    }

    const escapedQuery = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    filter.$or = [
      { title: { $regex: escapedQuery, $options: 'i' } },
      { description: { $regex: escapedQuery, $options: 'i' } },
    ];
  }

  const skip = (page - 1) * limit;

  const [incidents, total] = await Promise.all([
    Incident.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Incident.countDocuments(filter),
  ]);

  res.status(200).json({
    status: 'success',
    results: incidents.length,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
    data: incidents,
  });
};

// GET one incident belonging to the logged-in user
export const getIncidentById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      status: 'fail',
      message: 'Invalid incident ID',
    });
  }

  const incident = await Incident.findOne({
    _id: id,
    user: req.user._id,
  });

  if (!incident) {
    return res.status(404).json({
      status: 'fail',
      message: 'Incident not found',
    });
  }

  res.status(200).json({
    status: 'success',
    data: incident,
  });
};

// UPDATE incident belonging to the logged-in user
export const updateIncident = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      status: 'fail',
      message: 'Invalid incident ID',
    });
  }

  const updates = pickAllowedFields(req.body);

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      status: 'fail',
      message: 'No valid fields provided for update',
    });
  }

  const incident = await Incident.findOneAndUpdate(
    {
      _id: id,
      user: req.user._id,
    },
    updates,
    {
      returnDocument: 'after',
      runValidators: true,
    }
  );

  if (!incident) {
    return res.status(404).json({
      status: 'fail',
      message: 'Incident not found',
    });
  }

  res.status(200).json({
    status: 'success',
    data: incident,
  });
};

// DELETE incident belonging to the logged-in user
export const deleteIncident = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      status: 'fail',
      message: 'Invalid incident ID',
    });
  }

  const incident = await Incident.findOneAndDelete({
    _id: id,
    user: req.user._id,
  });

  if (!incident) {
    return res.status(404).json({
      status: 'fail',
      message: 'Incident not found',
    });
  }

  res.status(200).json({
    status: 'success',
    message: 'Incident deleted successfully',
  });
};

// GET incident statistics for the logged-in user
export const getIncidentStats = async (req, res) => {
  const userId = req.user._id;

  const [total, open, investigating, resolved, critical] =
    await Promise.all([
      Incident.countDocuments({ user: userId }),
      Incident.countDocuments({ user: userId, status: 'Open' }),
      Incident.countDocuments({ user: userId, status: 'Investigating' }),
      Incident.countDocuments({ user: userId, status: 'Resolved' }),
      Incident.countDocuments({ user: userId, severity: 'Critical' }),
    ]);

  res.status(200).json({
    status: 'success',
    data: {
      total,
      open,
      investigating,
      resolved,
      critical,
    },
  });
};
