import React, { useState } from "react";
import "../styles/SearchContainer.css";

const SearchContainer = () => {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  return (
    <div className="search-container">
      <p>
        <strong>Search for available properties</strong>
      </p>
      <div className="search-bar-container">
        <input
          type="text"
          className="search-bar"
          placeholder="Start your own search..."
        />
        <button className="search-btn">Search</button>
      </div>
      <div className="dropdown-container">
        <div className="dropdown-container">
          <div className="dropdown">
            <label htmlFor="distance">Distance to University (m)</label>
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
            max="50000"
            step="100"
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
            max="50000"
            step="100"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default SearchContainer;
