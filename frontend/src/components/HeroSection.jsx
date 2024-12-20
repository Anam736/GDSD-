import React from "react";
import "../styles/HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <h2>
          <strong>Find a place that suits you!</strong>
        </h2>
        <p>
          Want to find a room? We are ready to help you find one that suits you
          and your lifestyle.
        </p>
        <button className="btn-rounded-black">GET STARTED</button>
        <div className="mt-4">
          <div className="stats-container">
            <div>
              <strong>200+</strong> <br /> Best Listed Rooms
            </div>
            <div>
              <strong>500+</strong> <br /> Happy Clients
            </div>
            <div>
              <strong>4.5+</strong> <br /> Client Rating
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
