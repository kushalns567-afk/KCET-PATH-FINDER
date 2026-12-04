import express from 'express';
import { db } from '../db.js';
import { BRANCHES, CATEGORIES, LOCATIONS } from '../../src/data/kcetData.js';

const router = express.Router();

// Helper to format a raw SQL college row into JSON
function formatCollegeRow(row) {
  if (!row) return null;
  return {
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
    image: row.image,
    cutoffs: row.cutoffs ? JSON.parse(row.cutoffs) : []
  };
}

// GET /api/colleges/meta/data
router.get('/meta/data', (req, res) => {
  return res.json({
    branches: BRANCHES,
    categories: CATEGORIES,
    locations: LOCATIONS
  });
});

// GET /api/colleges
router.get('/', (req, res) => {
  try {
    const { search, location, type, minNirf, limit = 150, offset = 0 } = req.query;

    let query = 'SELECT * FROM colleges WHERE 1=1';
    const params = [];

    if (search) {
      query += ' AND (name LIKE ? OR code LIKE ? OR location LIKE ?)';
      const term = `%${search.trim()}%`;
      params.push(term, term, term);
    }

    if (location && location !== 'ALL') {
      query += ' AND location = ?';
      params.push(location);
    }

    if (type && type !== 'ALL') {
      query += ' AND type = ?';
      params.push(type);
    }

    if (minNirf) {
      query += ' AND nirf IS NOT NULL AND nirf <= ?';
      params.push(parseInt(minNirf, 10));
    }

    query += ' ORDER BY CASE WHEN nirf IS NULL THEN 9999 ELSE nirf END ASC, name ASC LIMIT ? OFFSET ?';
    params.push(parseInt(limit, 10), parseInt(offset, 10));

    const rows = db.prepare(query).all(...params);
    const colleges = rows.map(formatCollegeRow);

    return res.json({
      total: colleges.length,
      colleges
    });
  } catch (error) {
    console.error('Fetch colleges error:', error);
    return res.status(500).json({ error: 'Failed to retrieve colleges.' });
  }
});

// GET /api/colleges/:id
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const row = db.prepare('SELECT * FROM colleges WHERE id = ? OR code = ?').get(id, id);
    if (!row) {
      return res.status(404).json({ error: 'College not found.' });
    }
    return res.json({ college: formatCollegeRow(row) });
  } catch (error) {
    console.error('Fetch college detail error:', error);
    return res.status(500).json({ error: 'Failed to fetch college detail.' });
  }
});

// POST /api/colleges (Add custom college & cutoffs)
router.post('/', (req, res) => {
  try {
    const data = req.body;
    if (!data.name || !data.code) {
      return res.status(400).json({ error: 'College Name and Code are required.' });
    }

    const collegeId = data.id || `custom-${Date.now()}`;
    const code = data.code.toUpperCase().trim();
    const name = data.name.trim();

    const insertCollege = db.prepare(`
      INSERT OR REPLACE INTO colleges (
        id, code, name, location, established, type, nirf, naac,
        avg_package, highest_package, fee_govt, fee_management,
        campus_size, facilities, website, phone, email, image, cutoffs
      ) VALUES (
        @id, @code, @name, @location, @established, @type, @nirf, @naac,
        @avg_package, @highest_package, @fee_govt, @fee_management,
        @campus_size, @facilities, @website, @phone, @email, @image, @cutoffs
      )
    `);

    insertCollege.run({
      id: collegeId,
      code,
      name,
      location: data.location || 'Bengaluru',
      established: data.established || new Date().getFullYear(),
      type: data.type || 'Autonomous / Private',
      nirf: data.nirf ? Number(data.nirf) : null,
      naac: data.naac || 'A',
      avg_package: data.avgPackage || '7.0 LPA',
      highest_package: data.highestPackage || '25.0 LPA',
      fee_govt: data.feeGovt || '₹1,07,840 / yr',
      fee_management: data.feeManagement || '₹4,50,000 / yr',
      campus_size: data.campusSize || '15 Acres',
      facilities: JSON.stringify(data.facilities || ['Wi-Fi', 'Library', 'Hostel', 'Labs']),
      website: data.website || 'https://kea.kar.nic.in',
      phone: data.phone || '080-23460460',
      email: data.email || 'kea@kar.nic.in',
      image: data.image || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
      cutoffs: JSON.stringify(data.cutoffs || [])
    });

    // Re-index cutoff branches for this college
    if (Array.isArray(data.cutoffs)) {
      const insertIndex = db.prepare(`
        INSERT INTO cutoffs_index (college_id, branch_code, round, category, cutoff_rank)
        VALUES (?, ?, ?, ?, ?)
      `);

      for (const item of data.cutoffs) {
        if (item.round1) {
          for (const [cat, rank] of Object.entries(item.round1)) {
            if (typeof rank === 'number' && rank > 0) {
              insertIndex.run(collegeId, item.branch, 1, cat, rank);
            }
          }
        }
        if (item.round2) {
          for (const [cat, rank] of Object.entries(item.round2)) {
            if (typeof rank === 'number' && rank > 0) {
              insertIndex.run(collegeId, item.branch, 2, cat, rank);
            }
          }
        }
      }
    }

    const created = db.prepare('SELECT * FROM colleges WHERE id = ?').get(collegeId);
    return res.status(201).json({
      message: 'College added successfully',
      college: formatCollegeRow(created)
    });
  } catch (error) {
    console.error('Add college error:', error);
    return res.status(500).json({ error: 'Failed to add college.' });
  }
});

export default router;
