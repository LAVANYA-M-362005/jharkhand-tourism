const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  title: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  description: String,
  price: Number,
  images: [String],
  category: { type: String, default: 'craft' }, // 'homestay' | 'craft' | 'experience'
  location: { type: { type: String, default: 'Point' }, coordinates: [Number] }, // [lng, lat]
  verified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Listing', listingSchema);
