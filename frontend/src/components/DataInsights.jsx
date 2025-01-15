import React from "react";
import "../styles/DataInsights.css";

const DataInsights = () => {
  return (
    <section className="data-insights">
      <div className="container">
        <div className="content-wrapper">
          <div className="text-container">
            <h3>
              Join more than 15,000 renters who’ve searched for their perfect
              house!!
            </h3>
            <p>
              Student property research across 46 locations. As a leading
              services provider for the Fulda student accommodation sector, our
              focus on data and technology provides unrivaled insights into
              housing in 46 locations across Fulda. Student property research
              across 46 locations. As a leading services provider for the Fulda
              student accommodation sector, our focus on data and technology
              provides.
            </p>
          </div>
          <div className="image-container">
            <img
              src="images/insights.jpg"
              className="data-image"
              alt="Data Insights"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataInsights;
