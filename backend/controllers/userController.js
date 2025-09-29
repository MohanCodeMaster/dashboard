const db = require("../config/db");

// Active users count
exports.getActiveUsers = (req, res) => {
  const query = `SELECT COUNT(*) AS total FROM users`;
  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0]);
  });
};

// Platform distribution
exports.getPlatformDistribution = (req, res) => {
  const query = `SELECT platform, COUNT(*) AS total FROM users GROUP BY platform`;
  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};
