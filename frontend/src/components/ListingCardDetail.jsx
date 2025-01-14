import React from "react";
import "../styles/ListingCardDetail.css";

const ListingCardDetail = () => {
  return (
    <div className="property-card-detail">
      <div className="property-header-detail">
        <h3>Spacious 4 room WG available</h3>
        <p>Leipziger Str. 125</p>
        <span className="rating-detail">
          <em>Rating: 4.5</em>
        </span>
      </div>
      <div className="property-image-detail">
        <div className="image-placeholder-detail">
          <p>Image</p>
        </div>
      </div>
      <div className="property-details-detail">
        <span>Size: 31 sq. m</span>
        <span>Total Rent: 450 EUR</span>
      </div>
    </div>
  );
};

export default ListingCardDetail;
