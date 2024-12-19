import React from "react";
import "../styles/MostViewedApartments.css";

const MostViewedApartments = () => {
  return (
    <section className="most-viewed-apartments">
      <h2>Check out our most viewed apartments</h2>
      <div className="apartments-container">
        <div className="apartment-card">
          <img src="images/apartment1.jpeg" alt="Luxury city view apartment" />
          <h3>Luxury city view apartment</h3>
          <p>
            <strong>Views:</strong> 2,350
          </p>
        </div>
        <div className="apartment-card">
          <img src="images/apartment2.jpeg" alt="Cozy apartment downtown" />
          <h3>Cozy apartment downtown</h3>
          <p>
            <strong>Views:</strong> 1,800
          </p>
        </div>
        <div className="apartment-card">
          <img
            src="images/apartment3.jpg"
            alt="Modern apartment near HS Fulda"
          />
          <h3>Modern apartment near HS Fulda</h3>
          <p>
            <strong>Views:</strong> 1,500
          </p>
        </div>
        <div className="apartment-card">
          <img
            src="images/apartment4.jpg"
            alt="Spacious student apartment for 2 people"
          />
          <h3>Spacious student apartment for 2 people</h3>
          <p>
            <strong>Views:</strong> 1,200
          </p>
        </div>
      </div>
    </section>
  );
};

export default MostViewedApartments;
