const express = require('express');
const Rate = require('../models/Rate');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const rates = await Rate.find();
    res.json({ rates });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:category', authMiddleware, roleMiddleware(['Company']), async (req, res) => {
  try {
    const { ratePerKg } = req.body;
    
    if (ratePerKg < 0) {
      return res.status(400).json({ message: 'Rate must be a positive number' });
    }
    
    const rate = await Rate.findOneAndUpdate(
      { category: req.params.category },
      { ratePerKg, updatedBy: req.user.userId },
      { new: true, upsert: true }
    );
    
    res.json({ category: rate.category, ratePerKg: rate.ratePerKg, message: 'Rate updated successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
