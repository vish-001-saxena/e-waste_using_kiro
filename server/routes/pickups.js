const express = require('express');
const Pickup = require('../models/Pickup');
const Rate = require('../models/Rate');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware(['Customer']), async (req, res) => {
  try {
    const { category, estimatedWeight, scheduledTime, address } = req.body;
    
    const pickup = new Pickup({
      customerId: req.user.userId,
      category,
      estimatedWeight,
      scheduledTime,
      address,
      status: 'Appointment Booked'
    });
    
    await pickup.save();
    
    res.status(201).json({ 
      pickupId: pickup._id, 
      status: pickup.status,
      message: 'Pickup appointment created successfully' 
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const pickup = await Pickup.findById(req.params.id);
    if (!pickup) {
      return res.status(404).json({ message: 'Pickup not found' });
    }
    res.json(pickup);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/customer/:customerId', authMiddleware, roleMiddleware(['Customer']), async (req, res) => {
  try {
    if (req.user.userId !== req.params.customerId) {
      return res.status(403).json({ message: 'Access denied' });
    }
    const pickups = await Pickup.find({ customerId: req.params.customerId });
    res.json({ pickups });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/collector/:collectorId', authMiddleware, roleMiddleware(['Collector']), async (req, res) => {
  try {
    if (req.user.userId !== req.params.collectorId) {
      return res.status(403).json({ message: 'Access denied' });
    }
    const pickups = await Pickup.find({ collectorId: req.params.collectorId }).sort({ scheduledTime: 1 });
    res.json({ pickups });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/collected/all', authMiddleware, roleMiddleware(['Company']), async (req, res) => {
  try {
    const pickups = await Pickup.find({ status: 'Collected' });
    res.json({ pickups });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.patch('/:id/status', authMiddleware, roleMiddleware(['Collector', 'Company']), async (req, res) => {
  try {
    const { status, collectorLocation } = req.body;
    
    const pickup = await Pickup.findById(req.params.id);
    if (!pickup) {
      return res.status(404).json({ message: 'Pickup not found' });
    }
    
    pickup.status = status;
    if (status === 'Out for Pickup' && collectorLocation) {
      pickup.collectorLocation = {
        latitude: collectorLocation.latitude,
        longitude: collectorLocation.longitude,
        lastUpdated: new Date()
      };
    }
    
    await pickup.save();
    
    res.json({ pickup, message: 'Status updated successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.patch('/:id/assign', authMiddleware, roleMiddleware(['Company']), async (req, res) => {
  try {
    const { collectorId } = req.body;
    
    const pickup = await Pickup.findById(req.params.id);
    if (!pickup) {
      return res.status(404).json({ message: 'Pickup not found' });
    }
    
    pickup.collectorId = collectorId;
    pickup.status = 'Collector Assigned';
    await pickup.save();
    
    res.json({ pickup, message: 'Collector assigned successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post('/:id/dispatch', authMiddleware, roleMiddleware(['Company']), async (req, res) => {
  try {
    const { actualWeight } = req.body;
    
    const pickup = await Pickup.findById(req.params.id);
    if (!pickup) {
      return res.status(404).json({ message: 'Pickup not found' });
    }
    
    if (pickup.status !== 'Collected') {
      return res.status(400).json({ message: 'Cannot dispatch pickup that has not been collected' });
    }
    
    const rate = await Rate.findOne({ category: pickup.category });
    if (!rate) {
      return res.status(400).json({ message: `Rate not configured for category: ${pickup.category}` });
    }
    
    const payout = rate.ratePerKg * actualWeight;
    
    pickup.actualWeight = actualWeight;
    pickup.payout = payout;
    pickup.status = 'Dispatched';
    pickup.paymentStatus = 'Paid';
    await pickup.save();
    
    // logToBlockchain(pickup);
    
    res.json({ payout, pickup, message: 'Pickup dispatched successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// function logToBlockchain(pickup) {
//   // Future: Log dispatch transaction to blockchain for immutable record
// }

module.exports = router;
