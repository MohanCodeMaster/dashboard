const express = require("express");
const { getNewJobs, getJobCategories } = require("../controllers/jobController");

const router = express.Router();

router.get("/new-today", getNewJobs);
router.get("/categories", getJobCategories);

module.exports = router;
