import React, { useState } from "react";
import "../styles/SearchContainerHome.css";

const SearchContainerHome = ({ onGoToFilter }) => {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(9999);
  return (
    <div className="search-container-home">
      <p>
        <strong>Search for available properties</strong>
      </p>
      <div className="search-bar-container-home">
        <input
          type="text"
          className="search-bar-home"
          placeholder="Start your own search..."
        />
        <button className="search-btn-home" onClick={onGoToFilter}>Search</button>
      </div>
      <div className="dropdown-container-home">
        <div className="dropdown-container-home">
          <div className="dropdown-home">
            <label htmlFor="distance">Distance to University (m)</label>
            <input
              id="distance"
              type="number"
              className="dropdown-input-home"
              min="0"
              step="1"
            />
          </div>
        </div>
        <div className="dropdown-container-home">
          <div className="dropdown-home">
            <label htmlFor="size">Size (qm)</label>
            <input
              id="size"
              type="number"
              className="dropdown-input-home"
              min="0"
              step="1"
            />
          </div>
        </div>
        <div className="slider-container-home">
          <label htmlFor="minprice">Min. Price (€): {minPrice}</label>
          <input
            id="minprice"
            type="range"
            className="price-slider-home"
            min="0"
            max="9999"
            step="50"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>
        <div className="slider-container-home">
          <label htmlFor="maxprice">Max. Price (€): {maxPrice}</label>
          <input
            id="maxprice"
            type="range"
            className="price-slider-home"
            min="0"
            max="9999"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default SearchContainerHome;
