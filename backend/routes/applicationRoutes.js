const express = require("express");
const { getApplicationsToday, getJobSeekersByDistrict } = require("../controllers/applicationController");

const router = express.Router();

router.get("/today", getApplicationsToday);
router.get("/districts", getJobSeekersByDistrict);

module.exports = router;
