const db = require("../config/db");

// New jobs today
exports.getNewJobs = (req, res) => {
  const query = `SELECT COUNT(*) AS total FROM jobs WHERE DATE(created_at) = CURDATE()`;
  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0]);
  });
};

// Most viewed categories
exports.getJobCategories = (req, res) => {
  const query = `SELECT category, COUNT(*) AS total FROM jobs GROUP BY category ORDER BY total DESC LIMIT 7`;
  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};
