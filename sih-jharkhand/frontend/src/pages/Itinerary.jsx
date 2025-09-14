import React, { useState } from "react";
import axios from "../utils/axios";

export default function Itinerary() {
  const [days, setDays] = useState(2);
  const [interests, setInterests] = useState([]);
  const [plan, setPlan] = useState(null);

  const handleSubmit = async () => {
    try {
      const res = await axios.post("/itinerary", { days, interests });
      setPlan(res.data.itinerary);
    } catch (err) {
      console.error(err);
      alert("Failed to generate itinerary");
    }
  };

  const toggleInterest = (interest) => {
    setInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  return (
    <div className="container">
      <h1>AI Travel Itinerary Planner</h1>
      <div className="card itinerary-form-card">
        <div className="form-group">
          <label htmlFor="days">Number of Days:</label>
          <input
            id="days"
            type="number"
            value={days}
            min="1"
            max="7"
            onChange={(e) => setDays(Number(e.target.value))}
          />
        </div>

        <h3>Select Interests:</h3>
        <div className="interest-checkboxes">
          {["nature", "wildlife", "scenic", "spiritual", "culture", "shopping"].map((i) => (
            <label key={i} className="checkbox-label">
              <input
                type="checkbox"
                checked={interests.includes(i)}
                onChange={() => toggleInterest(i)}
              />
              {i}
            </label>
          ))}
        </div>

        <button onClick={handleSubmit} className="generate-button">Generate Plan</button>
      </div>

      {plan && (
        <div className="card itinerary-results-card">
          <h2>Your Itinerary</h2>
          {plan.map((dayPlan, idx) => (
            <div key={idx} className="day-plan">
              <h3>Day {idx + 1}</h3>
              <ul className="attraction-list">
                {dayPlan.map((a, j) => (
                  <li key={j} className="attraction-item">
                    {a.name} ({a.type}, {a.duration} hrs) — {a.location}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}