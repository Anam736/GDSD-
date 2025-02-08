import React, { useState } from "react";
import "../styles/SearchContainer.css";
import { useNavigate } from "react-router-dom";

const SearchContainer = ({ setFilters }) => {
  const [text, setText] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(9999);
  const [distance, setDistance] = useState("");
  const [size, setSize] = useState("");
  const [available, setAvailable] = useState("");
  const [furnished, setFurnished] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(sessionStorage.getItem("userType") !== null);

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters({
      minPrice,
      maxPrice,
      text,
      distance,
      size,
      available,
      furnished,
    });
  };

  const navigate = useNavigate();
  
  const goToMapSearch = () => navigate("/mapSearch");

  return (
    <div>
      <div class="search-container">
        <div class="left-buttons">
          <button class="left-btn" onClick={goToMapSearch} >Map</button>
        </div>
        <div class="search-content">
          <div class="search-bar-container">
            <input
              type="text"
              class="search-bar"
              placeholder="Start your own search..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            {/* TODO when pressing enter, also do search */}
            <button class="search-btn" onClick={handleSearch}>
              Search
            </button>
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
                  value={distance}
                  onChange={(e) => setDistance(e.target.value)}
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
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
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
              <h3>Selected advanced filters:</h3>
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
        </div>
      </div>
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

export default SearchContainer;
