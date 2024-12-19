import React, { useState, useEffect } from "react";
import "../styles/SearchContainer.css";

const SearchContainer = () => {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(9999);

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
            <div className="slider-container">
              <label htmlFor="minprice">Min. Price (€): {minPrice}</label>
              <input
                id="minprice"
                type="range"
                className="price-slider"
                min="0"
                max="9999"
                step="50"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>
            <div className="slider-container">
              <label htmlFor="maxprice">Max. Price (€): {maxPrice}</label>
              <input
                id="maxprice"
                type="range"
                className="price-slider"
                min="0"
                max="9999"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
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
