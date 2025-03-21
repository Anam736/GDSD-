import React from "react";
import "../styles/RecommendationCard.css";

function RecommendationCard({ recommendation }) {
  return (
    <div className="recommendation-card">
      <h3>{recommendation.title}</h3>
      <p>
        <b>Price:</b> €{recommendation.price}
      </p>
      <p>
        <b>Size:</b> {recommendation.size} sqm
      </p>
      <p>
        <b>Rooms:</b> {recommendation.numberRooms}
      </p>
      <p>
        <b>Furnished:</b> {recommendation.furnished ? "No" : "Yes"}
      </p>
      <p>
        <b>Distance:</b> {recommendation.distance} km
      </p>
      <p>
        <b>Similarity Score:</b> {recommendation.reason}
      </p>
      <div className="similar-attributes">
        <strong>Similar Attributes:</strong>
        <ul>
          {recommendation.similarAttributes?.map((attr, index) => (
            <li key={index}>{attr}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default RecommendationCard;
