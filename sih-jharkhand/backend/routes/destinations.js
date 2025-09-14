const express = require('express');
const Destination = require('../models/Destination');
const router = express.Router();

// list destinations
router.get('/', async (req, res) => {
  try {
    const list = await Destination.find().limit(100);
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// get by slug or id
router.get('/:id', async (req, res) => {
  try {
    const d = await Destination.findOne({ $or: [{ _id: req.params.id }, { slug: req.params.id }] });
    if (!d) return res.status(404).json({ error: 'Not found' });
    res.json(d);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// create (admin only - simple)
router.post('/', async (req, res) => {
  try {
    const dest = await Destination.create(req.body);
    res.json(dest);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
