import express from 'express';
import { db } from '../db.js';
import { BRANCHES } from '../../src/data/kcetData.js';

const router = express.Router();

// Branch lookup map for fast details
const branchMap = new Map();
BRANCHES.forEach(b => branchMap.set(b.code, b));

// POST /api/predict
router.post('/', (req, res) => {
  try {
    const {
      rank = 5000,
      category = 'GM',
      branches = [],
      location = 'ALL',
      type = 'ALL',
      round = 1,
      sortBy = 'match',
      search = ''
    } = req.body;

    const studentRank = Math.max(1, parseInt(rank, 10) || 5000);
    const roundKey = round === 2 ? 'round2' : 'round1';

    // Fetch colleges
    let collegeSql = 'SELECT * FROM colleges WHERE 1=1';
    const params = [];

    if (location && location !== 'ALL') {
      collegeSql += ' AND location = ?';
      params.push(location);
    }
    if (type && type !== 'ALL') {
      collegeSql += ' AND type = ?';
      params.push(type);
    }
    if (search) {
      collegeSql += ' AND (name LIKE ? OR code LIKE ?)';
      const t = `%${search.trim()}%`;
      params.push(t, t);
    }

    const colleges = db.prepare(collegeSql).all(...params);

    const predictions = [];

    for (const row of colleges) {
      const collegeObj = {
        id: row.id,
        code: row.code,
        name: row.name,
        location: row.location,
        established: row.established,
        type: row.type,
        nirf: row.nirf,
        naac: row.naac,
        avgPackage: row.avg_package,
        highestPackage: row.highest_package,
        feeGovt: row.fee_govt,
        feeManagement: row.fee_management,
        campusSize: row.campus_size,
        facilities: row.facilities ? JSON.parse(row.facilities) : [],
        website: row.website,
        phone: row.phone,
        email: row.email,
        image: row.image
      };

      const cutoffsList = row.cutoffs ? JSON.parse(row.cutoffs) : [];

      for (const cutoffObj of cutoffsList) {
        if (branches.length > 0 && !branches.includes(cutoffObj.branch)) {
          continue;
        }

        const roundData = cutoffObj[roundKey] || cutoffObj.round1;
        if (!roundData) continue;

        const categoryCutoff = roundData[category] || roundData['GM'];
        if (!categoryCutoff) continue;

        const ratio = categoryCutoff / studentRank;
        let chanceType = '';
        let chanceScore = 0;

        if (ratio >= 1.25) {
          chanceType = 'SAFE';
          chanceScore = Math.min(99, Math.round(75 + (ratio - 1.25) * 20));
        } else if (ratio >= 0.85) {
          chanceType = 'TARGET';
          chanceScore = Math.round(50 + (ratio - 0.85) * 60);
        } else {
          chanceType = 'DREAM';
          chanceScore = Math.max(5, Math.round(ratio * 55));
        }

        const bInfo = branchMap.get(cutoffObj.branch) || {};

        predictions.push({
          id: `${row.id}-${cutoffObj.branch}`,
          college: collegeObj,
          branchCode: cutoffObj.branch,
          branchName: bInfo.name || cutoffObj.branch,
          branchIcon: bInfo.icon || '🎓',
          cutoffRank: categoryCutoff,
          category,
          chanceType,
          chanceScore,
          ratio
        });
      }
    }

    // Sort predictions
    predictions.sort((a, b) => {
      if (sortBy === 'match') return b.chanceScore - a.chanceScore;
      if (sortBy === 'cutoff') return a.cutoffRank - b.cutoffRank;
      if (sortBy === 'nirf') return (a.college.nirf || 999) - (b.college.nirf || 999);
      if (sortBy === 'placement') {
        const pA = parseFloat(a.college.avgPackage) || 0;
        const pB = parseFloat(b.college.avgPackage) || 0;
        return pB - pA;
      }
      return 0;
    });

    const safeCount = predictions.filter(p => p.chanceType === 'SAFE').length;
    const targetCount = predictions.filter(p => p.chanceType === 'TARGET').length;
    const dreamCount = predictions.filter(p => p.chanceType === 'DREAM').length;

    return res.json({
      summary: {
        total: predictions.length,
        safeCount,
        targetCount,
        dreamCount,
        studentRank,
        category
      },
      predictions
    });
  } catch (error) {
    console.error('Prediction calculation error:', error);
    return res.status(500).json({ error: 'Failed to generate predictions.' });
  }
});

export default router;
