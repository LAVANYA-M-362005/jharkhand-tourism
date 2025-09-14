const express = require('express');
const router = express.Router();

// Dummy chatbot responses for hackathon demo
router.post('/', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  // Lowercase prompt for keyword matching
  const lower = prompt.toLowerCase();
  let reply = "I'm your Jharkhand Tourism Assistant! Ask me about places, culture, food, or travel.";

  if (lower.includes("hello") || lower.includes("hi")) {
    reply = "Hello 👋 Welcome to Jharkhand Tourism! Would you like to know about eco-tourism or cultural spots?";
  } else if (lower.includes("place") || lower.includes("destination")) {
    reply = "🌄 Must-visit places: Netarhat (Queen of Chotanagpur), Betla National Park, Hundru Falls, and Deoghar.";
  } else if (lower.includes("culture") || lower.includes("tribal")) {
    reply = "🎭 Jharkhand is rich in tribal culture — enjoy dance forms like Chhau, and explore handicrafts made by Santhal & Munda communities.";
  } else if (lower.includes("food")) {
    reply = "🍲 Popular Jharkhand dishes: Dhuska, Chilka Roti, Rugra, and Handia (traditional rice beer).";
  } else if (lower.includes("transport") || lower.includes("how to reach")) {
    reply = "🚆 You can reach Ranchi (capital) by train or flight. Local transport includes cabs, autos, and eco-tourism buses.";
  }

  res.json({ response: reply });
});

module.exports = router;
