const mongoose = require('mongoose');

const destSchema = new mongoose.Schema({
  name: String,
  slug: { type: String, index: true },
  shortDescription: String,
  longDescription: String,
  images: [String],
  location: { type: { type: String, default: 'Point' }, coordinates: [Number] }, // [lng, lat]
  tags: [String],
  avgVisitHours: { type: Number, default: 2 }
});

module.exports = mongoose.model('Destination', destSchema);
