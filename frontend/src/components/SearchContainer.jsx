import React, { useState, useEffect } from "react";
import useSpeechToText from "../hooks/useSpeechToText";
import "../styles/SearchContainer.css";

const SearchContainer = ({ setFilters, changeUseMap }) => {
  const [text, setText] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(9999);
  const [distance, setDistance] = useState("");
  const [size, setSize] = useState("");
  const [available, setAvailable] = useState("");
  const [furnished, setFurnished] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [dots, setDots] = useState("");
  const isLoggedIn = useState(
    sessionStorage.getItem("userType") !== null
  );

  const {
    isListening,
    startListening,
    stopListening,
    errorMessage,
  } = useSpeechToText({
    continuous: true,
    onResetFilters: () => {
      setMinPrice(0);
      setMaxPrice(9999);
      setDistance("");
      setSize("");
      setAvailable("");
      setFurnished("");
    },
    onSetMinPrice: (price) => {
      setMinPrice(price);
    },
    onSetMaxPrice: (price) => {
      setMaxPrice(price);
    },
    onSetDistance: (distance) => {
      setDistance(`${distance}`);
    },
    onSetSize: (size) => {
      setSize(`${size}`);
    },
    onSetAvailable: (value) => {
      setAvailable(value);
    },
    onSetFurnished: (value) => {
      setFurnished(value);
    },
  });

  const startStopListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleSearch = (e) => {
    stopListening();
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
    let intervalId;

    if (isListening) {
      intervalId = setInterval(() => {
        setDots((prev) => {
          if (prev === "...") {
            return ".";
          }
          return prev + ".";
        });
      }, 1000);
    } else {
      setDots("");
    }
    return () => {
      clearInterval(intervalId);
    };
  }, [isListening]);

  return (
    <div>
      <div className="search-container">
        <div className="left-buttons">
          <button className="left-btn" onClick={changeUseMap}>
            Map
          </button>
        </div>
        <div className="search-content">
          <div className="search-bar-container">
            <input
              type="text"
              className="search-bar"
              placeholder="Start your own search..."
              disabled={isListening}
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button className="search-btn" onClick={handleSearch}>
              Search
            </button>
            {isLoggedIn[0] && (
              <button
                className="search-btn-voice"
                onClick={() => {
                  startStopListening();
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="white"
                  className="bi bi-mic"
                  viewBox="0 0 16 16"
                >
                  <path d="M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V15h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-2.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5" />
                  <path d="M10 8a2 2 0 1 1-4 0V3a2 2 0 1 1 4 0zM8 0a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V3a3 3 0 0 0-3-3" />
                </svg>
                <span>
                  {isListening ? `Listening${dots}` : "Start voice commands"}
                </span>
              </button>
            )}
            {isLoggedIn[0] && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                className="bi bi-info-circle"
                viewBox="0 0 16 16"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
              </svg>
            )}
          </div>
          {isHovered && (
            <div className="helpPopup">
              <p>
                Use voice commands like e.g. "Set min price to 200" or "Reset
                all filters".
              </p>
            </div>
          )}
          {errorMessage && (
            <div className="error-message">
              <p>{errorMessage}</p>
            </div>
          )}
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
          {isLoggedIn[0] && (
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
