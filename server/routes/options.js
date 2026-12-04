import express from 'express';
import { db } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// GET /api/options (Fetch user's saved Option Entry list)
router.get('/', requireAuth, (req, res) => {
  try {
    const userId = req.user.id;
    const rows = db.prepare(`
      SELECT o.*, c.name as college_name, c.code as college_code, c.location as college_location,
             c.type as college_type, c.nirf as college_nirf, c.avg_package, c.highest_package,
             c.fee_govt, c.website, c.image
      FROM user_options o
      LEFT JOIN colleges c ON o.college_id = c.id
      WHERE o.user_id = ?
      ORDER BY o.priority_order ASC
    `).all(userId);

    const options = rows.map(r => ({
      id: r.option_id,
      college: {
        id: r.college_id,
        code: r.college_code,
        name: r.college_name,
        location: r.college_location,
        type: r.college_type,
        nirf: r.college_nirf,
        avgPackage: r.avg_package,
        highestPackage: r.highest_package,
        feeGovt: r.fee_govt,
        website: r.website,
        image: r.image
      },
      branchCode: r.branch_code,
      branchName: r.branch_name,
      branchIcon: r.branch_icon || '🎓',
      cutoffRank: r.cutoff_rank,
      category: r.category,
      chanceType: r.chance_type,
      chanceScore: r.chance_score,
      priorityOrder: r.priority_order
    }));

    return res.json({ options });
  } catch (error) {
    console.error('Fetch user options error:', error);
    return res.status(500).json({ error: 'Failed to fetch option entries.' });
  }
});

// POST /api/options/sync (Sync the entire option list in priority order)
router.post('/sync', requireAuth, (req, res) => {
  try {
    const userId = req.user.id;
    const { options = [] } = req.body;

    const syncTx = db.transaction((items) => {
      // Clear current user's entries
      db.prepare('DELETE FROM user_options WHERE user_id = ?').run(userId);

      const insertStmt = db.prepare(`
        INSERT INTO user_options (
          user_id, option_id, college_id, branch_code, branch_name, branch_icon,
          cutoff_rank, category, chance_type, chance_score, priority_order
        ) VALUES (
          ?, ?, ?, ?, ?, ?,
          ?, ?, ?, ?, ?
        )
      `);

      items.forEach((item, index) => {
        const collegeId = item.college?.id || item.collegeId || item.id.split('-')[0];
        insertStmt.run(
          userId,
          item.id,
          collegeId,
          item.branchCode || 'CS',
          item.branchName || '',
          item.branchIcon || '🎓',
          item.cutoffRank || 0,
          item.category || 'GM',
          item.chanceType || 'TARGET',
          item.chanceScore || 50,
          index + 1
        );
      });
    });

    syncTx(options);

    return res.json({
      message: 'Option entries synced successfully',
      count: options.length
    });
  } catch (error) {
    console.error('Sync user options error:', error);
    return res.status(500).json({ error: 'Failed to save option entries.' });
  }
});

// DELETE /api/options (Clear all options for this user)
router.delete('/', requireAuth, (req, res) => {
  try {
    const userId = req.user.id;
    db.prepare('DELETE FROM user_options WHERE user_id = ?').run(userId);
    return res.json({ message: 'All option entries cleared.' });
  } catch (error) {
    console.error('Clear options error:', error);
    return res.status(500).json({ error: 'Failed to clear options.' });
  }
});

export default router;
