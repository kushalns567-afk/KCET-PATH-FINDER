import { db, initDatabase } from './db.js';
import bcrypt from 'bcryptjs';
import { COLLEGES, BRANCHES, CATEGORIES, LOCATIONS } from '../src/data/kcetData.js';

initDatabase();

console.log(`Starting database seed with ${COLLEGES.length} colleges...`);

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

const insertCutoffIndex = db.prepare(`
  INSERT INTO cutoffs_index (college_id, branch_code, round, category, cutoff_rank)
  VALUES (?, ?, ?, ?, ?)
`);

// Clear old index records before re-indexing
db.prepare('DELETE FROM cutoffs_index').run();

const seedTransaction = db.transaction((colleges) => {
  for (const c of colleges) {
    insertCollege.run({
      id: c.id,
      code: c.code || c.id,
      name: c.name,
      location: c.location,
      established: c.established || null,
      type: c.type || null,
      nirf: c.nirf || null,
      naac: c.naac || null,
      avg_package: c.avgPackage || null,
      highest_package: c.highestPackage || null,
      fee_govt: c.feeGovt || null,
      fee_management: c.feeManagement || null,
      campus_size: c.campusSize || null,
      facilities: JSON.stringify(c.facilities || []),
      website: c.website || null,
      phone: c.phone || null,
      email: c.email || null,
      image: c.image || null,
      cutoffs: JSON.stringify(c.cutoffs || [])
    });

    if (Array.isArray(c.cutoffs)) {
      for (const item of c.cutoffs) {
        const branchCode = item.branch;

        // Round 1
        if (item.round1) {
          for (const [cat, rank] of Object.entries(item.round1)) {
            if (typeof rank === 'number' && rank > 0) {
              insertCutoffIndex.run(c.id, branchCode, 1, cat, rank);
            }
          }
        }

        // Round 2
        if (item.round2) {
          for (const [cat, rank] of Object.entries(item.round2)) {
            if (typeof rank === 'number' && rank > 0) {
              insertCutoffIndex.run(c.id, branchCode, 2, cat, rank);
            }
          }
        }
      }
    }
  }

  // Create a default test user if not exists
  const userCheck = db.prepare('SELECT id FROM users WHERE email = ?').get('student@kcet.com');
  if (!userCheck) {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync('Password@123', salt);
    db.prepare(`
      INSERT INTO users (name, email, password_hash, kcet_rank, category)
      VALUES (?, ?, ?, ?, ?)
    `).run('Kushal Student', 'student@kcet.com', hash, 4500, 'GM');
    console.log('Created default demo user: student@kcet.com / Password@123');
  }
});

seedTransaction(COLLEGES);

const collegeCount = db.prepare('SELECT COUNT(*) as count FROM colleges').get().count;
const cutoffCount = db.prepare('SELECT COUNT(*) as count FROM cutoffs_index').get().count;

console.log(`Database seeded successfully!`);
console.log(`- Colleges inserted: ${collegeCount}`);
console.log(`- Cutoff indexes created: ${cutoffCount}`);
