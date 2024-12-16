import React from "react";
import "../styles/ListingCard.css";

const ListingCard = () => {
  return (
    <div className="property-card">
      <div className="property-header">
        <h3>Spacious 4 room WG available</h3>
        <p>Leipziger Str. 125</p>
        <span className="rating">
          <em>Rating: 4.5</em>
        </span>
      </div>
      <div className="property-image">
        <div className="image-placeholder">
          <p>Image</p>
        </div>
      </div>
      <div className="property-details">
        <span>Size: 31 sq. m</span>
        <span>Total Rent: 450 EUR</span>
      </div>
    </div>
  );
};

export default ListingCard;
