import React, { useState } from "react";
import "../styles/SearchContainerHome.css";

const SearchContainerHome = ({ onGoToFilter }) => {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(9999);
  const [distance, setDistance] = useState("");
  const [size, setSize] = useState("");
  const [available, setAvailable] = useState("");
  const [furnished, setFurnished] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(sessionStorage.getItem("userType") !== null);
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
        <button className="search-btn-home" onClick={onGoToFilter}>
          Search
        </button>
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
      {isLoggedIn && (
        <div className="filter-btn-row">
          <button
            className="apply-filters"
            onClick={() => setIsPopupOpen(true)}
          >
            Apply more filters
          </button>
        </div>
      )}
      {(available !== "" || furnished !== "") && (
        <div className="selectedAdvancedFilters">
          <p>Selected advanced filters:</p>
          {available !== "" && (
            <div className="selectedAdvancedFilters">
              <strong>Available: </strong> {available ? "Yes" : "No"}
            </div>
          )}
          {furnished !== "" && (
            <div className="selectedAdvancedFilters">
              <strong>Furnished: </strong> {furnished ? "Yes" : "No"}
            </div>
          )}
        </div>
      )}
      {isPopupOpen && (
        <div className="popupOverlay">
          <div className="popupContent">
            <h2>Advanced Filters</h2>
            <div>
              <label>Available?</label>
              <select
                value={available === "" ? "" : available ? "Yes" : "No"}
                onChange={(e) =>
                  setAvailable(
                    e.target.value === "Yes"
                      ? true
                      : e.target.value === "No"
                      ? false
                      : null
                  )
                }
              >
                <option value="" disabled>
                  Choose an option
                </option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              <br />
              <label>Furnished?</label>
              <select
                value={furnished === "" ? "" : furnished ? "Yes" : "No"}
                onChange={(e) =>
                  setFurnished(
                    e.target.value === "Yes"
                      ? true
                      : e.target.value === "No"
                      ? false
                      : null
                  )
                }
              >
                <option value="" disabled>
                  Choose an option
                </option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            <button
              className="close-btn-popup"
              onClick={() => setIsPopupOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchContainerHome;
