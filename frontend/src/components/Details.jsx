import React from "react";
import "../styles/Details.css";

const Details = (listing) => {
  return (
    <div className="details">
      <h4>Details</h4>
      <p>
        <ul>
          <li>Is currently available: {listing.available}</li>
          <li>Distance to the Hochschule: {listing.distance}</li>
          <li>Number of rooms: {listing.numberRooms}</li>
          <li>Type of heating: {listing.typeHeating}</li>
          <li>Build in the year: {listing.buildyear}</li>
        </ul>
      </p>
      <p>
        <strong>Description:</strong>
        <ul>
          <li>{listing.description}</li>
        </ul>
      </p>
      <p>
        <strong>Additional Details:</strong>
        <ul>
          <li>{listing.furtherFeatures}</li>
        </ul>
      </p>
    </div>
  );
};

export default Details;
