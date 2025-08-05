const express = require('express');
const router = express.Router();
const Intern = require('../models/Intern');

// Fetch intern details
router.get('/', async (req, res) => {
  const intern = await Intern.findOne();
  res.json(intern);
});

// Add dummy intern
router.get('/add', async (req, res) => {
  const newIntern = new Intern({
    name: "Lavanya",
    referralCode: "lavanya2025",
    donations: 1250
  });
  await newIntern.save();
  res.send("Intern added");
});

module.exports = router;
