const express = require('express');
const router = express.Router();
const Portfolio = require('../models/portfolio.js');

// Get portfolio data
router.get('/', async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne();
    
    if (!portfolio) {
      portfolio = await Portfolio.create({});
    }
    
    res.json({ success: true, data: portfolio });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update portfolio (protected route)
router.put('/', async (req, res) => {
  try {
    const updates = req.body;
    updates.lastUpdated = Date.now();
    
    const portfolio = await Portfolio.findOneAndUpdate(
      {},
      updates,
      { new: true, upsert: true }
    );
    
    res.json({ success: true, data: portfolio });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;