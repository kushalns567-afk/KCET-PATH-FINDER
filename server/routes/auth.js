import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'kcet_default_fallback_secret_key';

// Helper to generate JWT token
function generateToken(user) {
  return jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// POST /api/auth/register
router.post('/register', (req, res) => {
  try {
    const { name, email, password, kcet_rank, category } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase().trim());
    if (existingUser) {
      return res.status(400).json({ error: 'An account with this email already exists.' });
    }

    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(password, salt);
    const rankNum = kcet_rank ? parseInt(kcet_rank, 10) : null;
    const catStr = category || 'GM';

    const insertResult = db.prepare(`
      INSERT INTO users (name, email, password_hash, kcet_rank, category)
      VALUES (?, ?, ?, ?, ?)
    `).run(name.trim(), email.toLowerCase().trim(), passwordHash, rankNum, catStr);

    const newUser = db.prepare('SELECT id, name, email, kcet_rank, category, created_at FROM users WHERE id = ?').get(insertResult.lastInsertRowid);
    const token = generateToken(newUser);

    return res.status(201).json({
      message: 'Account created successfully',
      token,
      user: newUser
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ error: 'Failed to create account. Please try again.' });
  }
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email.toLowerCase().trim());
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = bcrypt.compareSync(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const userProfile = {
      id: user.id,
      name: user.name,
      email: user.email,
      kcet_rank: user.kcet_rank,
      category: user.category,
      created_at: user.created_at
    };

    const token = generateToken(userProfile);

    return res.json({
      message: 'Logged in successfully',
      token,
      user: userProfile
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Server error during login.' });
  }
});

// GET /api/auth/me
router.get('/me', requireAuth, (req, res) => {
  return res.json({ user: req.user });
});

// PUT /api/auth/profile
router.put('/profile', requireAuth, (req, res) => {
  try {
    const { name, kcet_rank, category } = req.body;
    const current = req.user;

    const newName = name !== undefined ? name.trim() : current.name;
    const newRank = kcet_rank !== undefined ? (kcet_rank ? parseInt(kcet_rank, 10) : null) : current.kcet_rank;
    const newCategory = category !== undefined ? category : current.category;

    db.prepare(`
      UPDATE users 
      SET name = ?, kcet_rank = ?, category = ?
      WHERE id = ?
    `).run(newName, newRank, newCategory, current.id);

    const updatedUser = db.prepare('SELECT id, name, email, kcet_rank, category, created_at FROM users WHERE id = ?').get(current.id);

    return res.json({
      message: 'Profile updated successfully',
      user: updatedUser
    });
  } catch (error) {
    console.error('Profile update error:', error);
    return res.status(500).json({ error: 'Failed to update profile.' });
  }
});

export default router;
