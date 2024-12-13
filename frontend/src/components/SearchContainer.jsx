import React from "react";
import "../styles/SearchContainer.css";

const SearchContainer = () => {
  return (
    <div>
      <div class="search-container">
        <div class="left-buttons">
          <button class="left-btn">Map</button>
        </div>
        <div class="search-content">
          <div class="search-bar-container">
            <input
              type="text"
              class="search-bar"
              placeholder="Start your own search..."
            />
            <button class="search-btn">Search</button>
          </div>
          {/* TODO rename dropdown because not fitting */}
          <div className="dropdown-container">
            <div className="dropdown-container">
              <div className="dropdown">
                <label htmlFor="distance">Distance to University</label>
                <input
                  id="distance"
                  type="number"
                  className="dropdown-input"
                  min="0"
                  step="1"
                />
              </div>
            </div>
            <div className="dropdown-container">
              <div className="dropdown">
                <label htmlFor="size">Size (qm)</label>
                <input
                  id="size"
                  type="number"
                  className="dropdown-input"
                  min="0"
                  step="1"
                />
              </div>
            </div>
            <div className="dropdown-container">
              <div className="dropdown">
                <label htmlFor="minprice">Min. Price (€)</label>
                <input
                  id="minprice"
                  type="number"
                  className="dropdown-input"
                  min="0"
                  step="1"
                />
              </div>
            </div>
            <div className="dropdown-container">
              <div className="dropdown">
                <label htmlFor="maxprice">Max. Price (€)</label>
                <input
                  id="maxprice"
                  type="number"
                  className="dropdown-input"
                  min="0"
                  step="1"
                />
              </div>
            </div>
          </div>
          <div class="filter-btn-row">
            <button class="apply-filters">Apply more filters</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchContainer;
