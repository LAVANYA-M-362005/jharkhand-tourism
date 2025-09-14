const express = require('express');
const router = express.Router();

// Simple dataset of attractions
const attractions = [
  { name: "Netarhat", type: "nature", duration: 6, location: "Latehar" },
  { name: "Betla National Park", type: "wildlife", duration: 5, location: "Palamu" },
  { name: "Hundru Falls", type: "nature", duration: 3, location: "Ranchi" },
  { name: "Deoghar", type: "spiritual", duration: 4, location: "Deoghar" },
  { name: "Patratu Valley", type: "scenic", duration: 4, location: "Ramgarh" },
  { name: "Ranchi Museum", type: "culture", duration: 2, location: "Ranchi" },
  { name: "Tribal Handicrafts Market", type: "shopping", duration: 2, location: "Ranchi" }
];

// POST /api/itinerary
router.post('/', (req, res) => {
  const { days, interests } = req.body;

  if (!days || !interests || !Array.isArray(interests)) {
    return res.status(400).json({ error: "Days and interests (array) are required" });
  }

  // Filter attractions by interests
  let filtered = attractions.filter(a =>
    interests.includes(a.type) || interests.includes("all")
  );

  // Simple itinerary allocation
  let plan = [];
  let day = 1, hoursUsed = 0;

  filtered.forEach(a => {
    if (!plan[day - 1]) plan[day - 1] = [];
    plan[day - 1].push(a);
    hoursUsed += a.duration;

    if (hoursUsed >= 8) {
      day++;
      hoursUsed = 0;
    }
    if (day > days) return;
  });

  res.json({ itinerary: plan });
});

module.exports = router;
