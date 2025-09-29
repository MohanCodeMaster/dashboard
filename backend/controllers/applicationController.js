const db = require("../config/db");

// Applications today
exports.getApplicationsToday = (req, res) => {
  const query = `SELECT COUNT(*) AS total FROM applications WHERE DATE(created_at) = CURDATE()`;
  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0]);
  });
};

// Job seeker distribution by district
exports.getJobSeekersByDistrict = (req, res) => {
  const query = `
    SELECT district, COUNT(*) AS job_seekers
    FROM users 
    GROUP BY district
    ORDER BY job_seekers DESC
    LIMIT 10
  `;
  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};
