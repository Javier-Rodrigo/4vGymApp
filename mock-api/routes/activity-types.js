const express = require('express');
const router = express.Router();
const activityTypes = require('../mock-data/activity-types.json');

// GET /activity-types
router.get('/', (req, res) => {
  res.json(activityTypes);
});

module.exports = router;
