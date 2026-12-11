
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/authRoutes.js';
import morgan from 'morgan';

import incidentRoutes from './routes/incidentRoutes.js';

const app = express();

// Middleware
app.use(helmet());
const allowedOrigins = [
  'http://localhost:5173',
  'https://cloud-ops-desk.vercel.app',
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(morgan('dev'));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'CloudOps Desk API is running',
  });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Incident routes
app.use('/api/incidents', incidentRoutes);

// Centralized error handling
app.use((err, req, res, next) => {
  console.error(err);

  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      status: 'fail',
      message: 'Validation failed',
      errors: Object.values(err.errors).map((item) => item.message),
    });
  }

  // Invalid MongoDB ObjectId
  if (err.name === 'CastError') {
    return res.status(400).json({
      status: 'fail',
      message: 'Invalid resource ID',
    });
  }

  // Duplicate MongoDB field
  if (err.code === 11000) {
    return res.status(409).json({
      status: 'fail',
      message: 'A record with this value already exists',
    });
  }

  // Malformed JSON request body
  if (
    err instanceof SyntaxError &&
    err.status === 400 &&
    'body' in err
  ) {
    return res.status(400).json({
      status: 'fail',
      message: 'Malformed JSON request body',
    });
  }

  // Unexpected errors
  return res.status(500).json({
    status: 'error',
    message: 'Internal server error',
  });
});

export default app;
