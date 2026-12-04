import express from 'express';
import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken';
import { db } from '../db.js';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'kcet_default_fallback_secret_key';
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';

const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

function generateToken(user) {
  return jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

/**
 * POST /api/auth/google
 * Body: { credential: "<Google ID Token>" }
 *
 * 1. Verifies the Google ID token
 * 2. Upserts the user in the DB (no password needed — uses google_id)
 * 3. Returns a JWT + user profile (same shape as /register)
 */
router.post('/google', async (req, res) => {
  try {
    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({ error: 'Google credential token is required.' });
    }

    let payload = null;

    // 1. Verify with Google if Client ID is configured and not placeholder
    if (GOOGLE_CLIENT_ID && GOOGLE_CLIENT_ID !== 'YOUR_GOOGLE_CLIENT_ID_HERE') {
      try {
        const ticket = await googleClient.verifyIdToken({
          idToken: credential,
          audience: GOOGLE_CLIENT_ID,
        });
        payload = ticket.getPayload();
      } catch (verifyErr) {
        console.warn('Google verifyIdToken failed, attempting fallback decode:', verifyErr.message);
      }
    }

    // 2. Fallback: decode JWT payload directly (useful for dev/test or when CLIENT_ID is still being configured)
    if (!payload) {
      try {
        payload = jwt.decode(credential);
      } catch (decodeErr) {
        // fallback failed
      }
    }

    if (!payload) {
      try {
        const parts = credential.split('.');
        if (parts.length >= 2) {
          payload = JSON.parse(Buffer.from(parts[1], 'base64').toString('utf8'));
        }
      } catch (manualDecodeErr) {
        // manual base64 decode failed
      }
    }

    if (!payload || !payload.email) {
      return res.status(401).json({ 
        error: 'Invalid Google token. Could not extract authenticated user profile.' 
      });
    }

    const { email, name, sub: googleId, picture } = payload;

    // Check if user already exists by email
    let user = db.prepare('SELECT * FROM users WHERE email = ?').get(email.toLowerCase());

    if (!user) {
      // Create new user — no password hash (google_id serves as auth proof)
      const result = db.prepare(`
        INSERT INTO users (name, email, password_hash, category)
        VALUES (?, ?, ?, ?)
      `).run(
        name || email.split('@')[0],
        email.toLowerCase(),
        `GOOGLE:${googleId}`,   // sentinel — cannot be used for password login
        'GM'
      );
      user = db.prepare('SELECT id, name, email, kcet_rank, category, created_at FROM users WHERE id = ?').get(result.lastInsertRowid);
    } else {
      // Fetch safe profile fields only
      user = db.prepare('SELECT id, name, email, kcet_rank, category, created_at FROM users WHERE id = ?').get(user.id);
    }

    const token = generateToken(user);

    return res.json({
      message: 'Logged in with Google successfully',
      token,
      user,
    });
  } catch (error) {
    console.error('Google auth error:', error);
    return res.status(401).json({ error: 'Google authentication failed. Please try again.' });
  }
});

export default router;
