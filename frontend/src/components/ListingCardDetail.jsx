import React from "react";
import "../styles/ListingCardDetail.css";

const ListingCardDetail = (listing) => {
  const pictureURL = window.location.origin + "/" + listing.listing.media?.[0]?.path;
  return (
    <div className="property-card-detail">
      <div className="property-header-detail">
        <h3>{JSON.stringify(listing.listing.title)}</h3>
        <h4>{JSON.stringify(listing.listing.subtitle)}</h4>
        <p>{JSON.stringify(listing.listing.address)}</p>
        <span className="rating-detail">
          <em>Rating: 4.5</em>
        </span>
      </div>
      <div className="property-image-detail">
      <img src={listing.listing.media?.[0]?.path.includes("exampleBuilding.jpg")? pictureURL : window.location.origin + "/api/media?id=" + listing.listing.media?.[0]?.id} />
      </div>
      <div className="property-details-detail">
        <span>Size: {JSON.stringify(listing.listing.size)} sq m</span>
        <span>Total Rent: {JSON.stringify(listing.listing.price)} EUR</span>
      </div>
    </div>
  );
};

export default ListingCardDetail;
