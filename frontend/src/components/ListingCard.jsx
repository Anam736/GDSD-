import React from "react";
import "../styles/ListingCard.css";

const ListingCard = ({ listing, onClick }) => {
  const pictureURL = window.location.origin + "/" + listing.media?.[0]?.path;
  return (
    <section className="property-list">
      <div
        onClick={() => onClick(listing)}
        style={{
          cursor: "pointer",
        }}
      >
        <div className="property-card">
          <div className="property-img">
          <img src={listing.media?.[0]?.path.includes("exampleBuilding.jpg")? pictureURL : window.location.origin + "/api/media?id=" + listing.media?.[0]?.id} />
            <div className="heart-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-heart"
                viewBox="0 0 16 16"
              >
                <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
              </svg>
            </div>
          </div>
          <div className="property-info">
            <h4>{listing.title}</h4>
            <span>Rating: 4.5</span>
            <p>Leipziger Str. 125</p>
            <p>Size: {listing.size} sq ft</p>
            <h10>Total Rent: {listing.price} EUR</h10>
            <div className="property-actions">
              <a href="#">+Compare</a>
              <a href="#">Details</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ListingCard;
