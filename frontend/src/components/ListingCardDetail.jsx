import React from "react";
import "../styles/ListingCardDetail.css";

const ListingCardDetail = (listing) => {
  return (
    <div className="property-card-detail">
      <div className="property-header-detail">
        <h3>{listing.title}</h3>
        <h4>{listing.subtitle}</h4>
        <p>Leipziger Str. 125</p>
        <span className="rating-detail">
          <em>Rating: 4.5</em>
        </span>
      </div>
      <div className="property-image-detail">
        <img src={listing.media?.[0]?.path} />
      </div>
      <div className="property-details-detail">
        <span>Size: {listing.size} sq ft</span>
        <span>Total Rent: {listing.price} EUR</span>
      </div>
    </div>
  );
};

export default ListingCardDetail;
