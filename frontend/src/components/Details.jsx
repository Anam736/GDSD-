import React from "react";
import "../styles/Details.css";

const Details = ({listing}) => {
  return (
    <div className="details">
      <h4>Details</h4>
      <p>
        <ul>
          <li>Is {listing.available?"":"not"} currently available.</li>
          <li>Distance to the Hochschule: {listing.distance} km</li>
          <li>Number of rooms: {listing.numberRooms}</li>
          <li>Type of heating: {listing.typeHeating}</li>
          <li>Build in the year: {listing.buildYear}</li>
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
          <li>{listing.furtherDetails}</li>
        </ul>
      </p>
    </div>
  );
};

export default Details;
