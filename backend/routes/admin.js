const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.js');
const Portfolio = require('../models/portfolio.js');

// Get admin dashboard stats
router.get('/stats', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne();
    const stats = {
      lastUpdated: portfolio.lastUpdated,
      projectsCount: portfolio.projects.length,
      experienceCount: portfolio.experience.length,
      skillsCount: portfolio.about.skills.length
    };
    
    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update specific section
router.patch('/section/:section', auth, async (req, res) => {
  try {
    const { section } = req.params;
    const updateData = req.body;
    
    const portfolio = await Portfolio.findOneAndUpdate(
      {},
      { $set: { [section]: updateData }, lastUpdated: Date.now() },
      { new: true }
    );
    
    res.json({ success: true, data: portfolio });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;