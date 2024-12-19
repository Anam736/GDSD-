import React from "react";
import "../styles/Details.css";

const Details = () => {
  return (
    <div className="details">
      <h4>WG-Details</h4>
      <p>
        <strong>The WG:</strong>
        <ul>
          <li>31m² Zimmer in 4er WG</li>
          <li>4-person shared flat (1 woman and 2 men)</li>
          <li>Resident age: 22 to 28 years</li>
          <li>Smoking allowed on the balcony</li>
          <li>Student shared apartment, mixed shared apartment</li>
          <li>Language(s): German, English, Spanish</li>
        </ul>
      </p>
      <p>
        <strong>We are looking for:</strong>
        <ul>
          <li>Gender irrelevant between 22 and 38 years</li>
        </ul>
      </p>
    </div>
  );
};

export default Details;
