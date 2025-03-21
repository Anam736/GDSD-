import React, { useState } from "react";
import "../styles/RecommendationCard.css";

function RecommendationCard({ recommendation, userId, onFeedbackChange }) {
  const [feedback, setFeedback] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleFeedback = async (type) => {
    setFeedback(type); 

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          listingId: recommendation.listingID, 
          userId: userId, 
          feedbackType: type, 
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit feedback");
      }

      if (type === "dislike") {
        setFeedbackMessage("We won't recommend this listing for you anymore.");
      } 
      if (onFeedbackChange) {
        onFeedbackChange(recommendation.listingID, type);
      }
    } catch (error) {
      console.error("Error sending feedback:", error);
    }
  };

  return (
    <div className="recommendation-card">
      <h3>{recommendation.title}</h3>
      <p><b>Price:</b> €{recommendation.price}</p>
      <p><b>Size:</b> {recommendation.size} sqm</p>
      <p><b>Rooms:</b> {recommendation.numberRooms}</p>
      <p><b>Furnished:</b> {recommendation.furnished ? "Yes" : "No"}</p>
      <p><b>Distance:</b> {recommendation.distance} km</p>
      <p><b>Similarity Score:</b> {recommendation.reason}</p>

      <div className="similar-attributes">
        <strong>Similar Attributes:</strong>
        <ul>
          {recommendation.similarAttributes?.map((attr, index) => (
            <li key={index}>{attr}</li>
          ))}
        </ul>
      </div>

      <div className="feedback-buttons">
        <button
          onClick={() => handleFeedback("dislike")}
          disabled={feedback === "dislike"}
          style={{ color: "red"}}
        >
          Do not recommend this anymore.
        </button>
      </div>

      {feedbackMessage && <div className="feedback-message" style={{color: "red"}}><p>{feedbackMessage}</p></div>}
    </div>
  );
}

export default RecommendationCard;
