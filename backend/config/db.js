const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",     // your username
  password: "mohan", // your password
  database: "PGRKAM"
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL database");
  }
});

module.exports = db;
