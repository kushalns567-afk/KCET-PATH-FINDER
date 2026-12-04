import express from 'express';
import { db } from '../db.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// POST /api/feedback
router.post('/', optionalAuth, (req, res) => {
  try {
    const { rating, category, comment, userName } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'A valid rating between 1 and 5 is required.' });
    }

    const userId = req.user ? req.user.id : null;
    const authorName = req.user ? req.user.name : (userName || 'Anonymous Student');

    const result = db.prepare(`
      INSERT INTO feedback (user_id, user_name, rating, category, comment)
      VALUES (?, ?, ?, ?, ?)
    `).run(userId, authorName, parseInt(rating, 10), category || 'General', comment || '');

    return res.status(201).json({
      message: 'Feedback submitted successfully. Thank you for your feedback!',
      feedbackId: result.lastInsertRowid
    });
  } catch (error) {
    console.error('Submit feedback error:', error);
    return res.status(500).json({ error: 'Failed to submit feedback.' });
  }
});

// GET /api/feedback (Get feedback stats & recent reviews)
router.get('/', (req, res) => {
  try {
    const stats = db.prepare(`
      SELECT 
        COUNT(*) as totalReviews,
        ROUND(AVG(rating), 1) as averageRating,
        SUM(CASE WHEN rating = 5 THEN 1 ELSE 0 END) as fiveStar,
        SUM(CASE WHEN rating = 4 THEN 1 ELSE 0 END) as fourStar,
        SUM(CASE WHEN rating = 3 THEN 1 ELSE 0 END) as threeStar,
        SUM(CASE WHEN rating = 2 THEN 1 ELSE 0 END) as twoStar,
        SUM(CASE WHEN rating = 1 THEN 1 ELSE 0 END) as oneStar
      FROM feedback
    `).get();

    const recent = db.prepare(`
      SELECT id, user_name, rating, category, comment, created_at
      FROM feedback
      ORDER BY created_at DESC
      LIMIT 10
    `).all();

    return res.json({
      stats: {
        total: stats.totalReviews || 0,
        average: stats.averageRating || 5.0,
        breakdown: {
          5: stats.fiveStar || 0,
          4: stats.fourStar || 0,
          3: stats.threeStar || 0,
          2: stats.twoStar || 0,
          1: stats.oneStar || 0
        }
      },
      recent
    });
  } catch (error) {
    console.error('Fetch feedback error:', error);
    return res.status(500).json({ error: 'Failed to fetch feedback.' });
  }
});

export default router;
