import React, { useState, useRef, useEffect } from "react";
import "../styles/SearchContainer.css";

const SearchContainer = ({ setFilters, changeUseMap, userId }) => {
  const [text, setText] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(9999);
  const [distance, setDistance] = useState("");
  const [size, setSize] = useState("");
  const [available, setAvailable] = useState("");
  const [furnished, setFurnished] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(sessionStorage.getItem("userType") !== null);
  const [history, setHistory] = useState(null);
  const [filteredHistory, setFilteredHistory] = useState(null);
  const [dropdownIsOpen, setDropdownIsOpen] = useState(false);
  const dropdownRef = useRef(null);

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

  useEffect(() => {
      const fetchHistory = async () => {
        try{
          const response = await fetch("/api/searchHistory/get?userId=" + userId);
          if(!response.ok) {
            throw new Error("Error loading history.");
          }
          setHistory(await response.json());
        } catch (err) {
          console.error(err);
        }
      };
  
      fetchHistory();
  }, []);

  const handleFocus = () => {
    if(history != null && history.length > 0) {
      setFilteredHistory(history);
      setDropdownIsOpen(true);
    }
  }

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    if(history != null && history.length > 0) {
      setFilteredHistory(history.filter((entry) => entry.searchQuery.toUpperCase().includes(value.toUpperCase())));
      setDropdownIsOpen(true);
    }
  }

  const handleSelect = (entry) => {
    setText(entry);
    setDropdownIsOpen(false);
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div>
      <div class="search-container">
        <div class="left-buttons">
          <button class="left-btn" onClick={changeUseMap} >Map</button>
        </div>
        <div class="search-content">
          <div class="search-bar-container" ref={dropdownRef}>
            <input
              type="text"
              class="search-bar"
              placeholder="Start your own search..."
              value={text}
              onFocus={handleFocus}
              onChange={handleChange}
            />
            {/* TODO when pressing enter, also do search */}
            <button class="search-btn" onClick={handleSearch}>
              Search
            </button>
            {dropdownIsOpen && filteredHistory != null && filteredHistory.length > 0 && (
              <ul className="dropdown-list">
                {filteredHistory.map((entry, index) => (
                  <li key={index} onClick={() => handleSelect(entry.searchQuery)}>
                    {entry.searchQuery}
                  </li>
                ))}
              </ul>
            )}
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
