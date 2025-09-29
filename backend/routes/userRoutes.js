const express = require("express");
const { getActiveUsers, getPlatformDistribution } = require("../controllers/userController");

const router = express.Router();

router.get("/active", getActiveUsers);
router.get("/platform-distribution", getPlatformDistribution);

module.exports = router;
