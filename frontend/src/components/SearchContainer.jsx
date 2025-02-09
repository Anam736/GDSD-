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
  const [isLoggedIn, setIsLoggedIn] = useState(
    sessionStorage.getItem("userType") !== null
  );
  const [isProcessingCommand, setIsProcessingCommand] = useState(false);

  const {
    isListening,
    transcription,
    startListening,
    stopListening,
    commands,
    setTranscription,
    errorMessage,
  } = useSpeechToText({ continuous: true });

  const removeStopFromTranscript = (transcription) => {
    const cleanSentence = transcription.replace(/[.,!?;:()]/g, " ").trim();
    const singleWords = cleanSentence.split(/\s+/); 
    const lastWord = singleWords[singleWords.length - 1].toLowerCase(); 
  
    if (lastWord === "stop") {
      words.pop();
    }
  
    return words.join(" ");
  };

  const startStopListening = () => {
    if (isListening) {
      stopVoiceToText();
    } else {
      startListening();
    }
  };

  const stopVoiceToText = () => {
    const updatedTranscription = removeStopFromTranscript(transcription);
    setText(
      (prevValue) =>
        prevValue +
        (updatedTranscription.length
          ? (prevValue.length ? " " : "") + updatedTranscription
          : "")
    );
    stopListening();
    setTimeout(() => {
      setIsProcessingCommand(false);
    }, 500);
  };

  const handleSearch = (e) => {
    stopVoiceToText();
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
    if (!transcription || isProcessingCommand) return;

    const cleanedTranscription = transcription
      .trim()
      .toLowerCase()
      .replace(/\.$/, "");

    commands.forEach((command) => {
      if (cleanedTranscription.includes(command)) {
        console.log(`${command} command detected!`);

        setIsProcessingCommand(true);

        if (command === "stop") {
          stopVoiceToText();
        } else if (command === "delete") {
          setText("");
          setTranscription("");
          stopListening();
        }
      }
    });
  }, [transcription, isProcessingCommand]);

  return (
    <div>
      <div class="search-container">
        <div class="left-buttons">
          <button class="left-btn" onClick={changeUseMap} >Map</button>
        </div>
        <div class="search-content">
          <div class="search-bar-container">
            <input
              type="text"
              class="search-bar"
              placeholder="Start your own search..."
              disabled={isListening}
              value={
                isListening
                  ? text +
                    (transcription.length
                      ? (text.length ? " " : "") + transcription
                      : "")
                  : text
              }
              onChange={(e) => setText(e.target.value)}
            />
            <button class="search-btn" onClick={handleSearch}>
              Search
            </button>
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
                class="bi bi-mic"
                viewBox="0 0 16 16"
              >
                <path d="M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V15h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-2.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5" />
                <path d="M10 8a2 2 0 1 1-4 0V3a2 2 0 1 1 4 0zM8 0a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V3a3 3 0 0 0-3-3" />
              </svg>
              <span>{isListening ? "Stop" : "Start"}</span>
            </button>
          </div>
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
