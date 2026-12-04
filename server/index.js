import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDatabase } from './db.js';

import authRouter from './routes/auth.js';
import googleAuthRouter from './routes/googleAuth.js';
import collegesRouter from './routes/colleges.js';
import predictionsRouter from './routes/predictions.js';
import optionsRouter from './routes/options.js';
import feedbackRouter from './routes/feedback.js';

dotenv.config();

// Initialize Database
initDatabase();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*', // Allow frontend client
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'KCET Pathfinder Backend API',
    database: 'SQLite',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/auth', authRouter);
app.use('/api/auth', googleAuthRouter);  // Google OAuth (POST /api/auth/google)
app.use('/api/colleges', collegesRouter);
app.use('/api/predict', predictionsRouter);
app.use('/api/options', optionsRouter);
app.use('/api/feedback', feedbackRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: 'Internal server error occurred.' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`🚀 KCET Pathfinder Backend running on port ${PORT}`);
  console.log(`🌐 Base API URL: http://localhost:${PORT}/api`);
  console.log(`✨ Health Check: http://localhost:${PORT}/api/health`);
  console.log(`===============================================`);
});
