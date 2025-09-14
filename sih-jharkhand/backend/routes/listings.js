const express = require('express');
const Listing = require('../models/Listing');
const { auth, admin } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');
const router = express.Router();

// get all listings
router.get('/', async (req, res) => {
  try {
    const list = await Listing.find().populate('owner', 'name email');
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// get unverified listings (admin only)
router.get('/unverified', auth, admin, async (req, res) => {
  try {
    const list = await Listing.find({ verified: false }).populate('owner', 'name email');
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// get listings for the logged-in user
router.get('/my', auth, async (req, res) => {
  try {
    const my_listings = await Listing.find({ owner: req.user._id }).populate('owner', 'name email');
    res.json(my_listings);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// create listing (owner must be logged in)
router.post('/', auth, upload.array('images', 5), async (req, res) => {
  try {
    const data = req.body;
    data.owner = req.user._id;

    if (req.files && req.files.length > 0) {
      data.images = req.files.map(f => f.path);
    }

    const listing = await Listing.create(data);
    res.status(201).json(listing);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// get single listing
router.get('/:id', async (req, res) => {
  try {
    const l = await Listing.findById(req.params.id).populate('owner', 'name email');
    if (!l) return res.status(404).json({ error: 'Not found' });
    res.json(l);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// verify listing (admin only)
router.post('/:id/verify', auth, admin, async (req, res) => {
  try {
    const l = await Listing.findByIdAndUpdate(req.params.id, { verified: true }, { new: true });
    res.json(l);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;