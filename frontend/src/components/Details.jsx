import React from "react";
import "../styles/Details.css";

const Details = (listing) => {
  return (
    <div className="details">
      <h4>Details</h4>
      <p>
        <ul>
          <li>Is currently available: {JSON.stringify(listing.listing.available)}</li>
          <li>Distance to the Hochschule: {JSON.stringify(listing.listing.distance)}</li>
          <li>Number of rooms: {JSON.stringify(listing.listing.numberRooms)}</li>
          <li>Type of heating: {JSON.stringify(listing.listing.typeHeating)}</li>
          <li>Build in the year: {JSON.stringify(listing.listing.buildYear)}</li>
        </ul>
      </p>
      <p>
        <strong>Description:</strong>
        <ul>
          <li>{JSON.stringify(listing.listing.description)}</li>
        </ul>
      </p>
      <p>
        <strong>Additional Details:</strong>
        <ul>
          <li>{JSON.stringify(listing.listing.furtherDetails)}</li>
        </ul>
      </p>
    </div>
  );
};

export default Details;
