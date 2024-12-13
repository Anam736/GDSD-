import React, { useState, useEffect } from "react";
import "../styles/SearchContainer.css";
// import axios from "axios";

const SearchContainer = () => {
  // TODO the listings itself should be printed out at the Listings.jsx component, not here!
  // const [listings, setListings] = useState([]);
  // const [text, setText] = useState("");
  // const [distance, setDistance] = useState("");
  // const [size, setSize] = useState("");
  // const [minPrice, setMinPrice] = useState("");
  // const [maxPrice, setMaxPrice] = useState("");
  // const [available, setAvailable] = useState(false);
  // const [furnished, setFurnished] = useState(false);
  
  // const handleSearch = async () => {
  //   try {
  //     const params = {
  //       text: text || undefined,
  //       distance: distance || undefined,
  //       size: size || undefined,
  //       minPrice: minPrice || undefined,
  //       maxPrice: maxPrice || undefined,
  //       // available: available || undefined,
  //       // furnished: furnished || undefined,
  //     };

  //     const response = await axios.get("http://localhost:8080/api/listings/search", { params });
  //     setListings(response.data);
  //   } catch (error) {
  //     console.error("Error fetching listings:", error);
  //   }
  // };

  // useEffect(() => {
  //   fetchListings();
  // }, []);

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
              // value={searchText}
              // onChange={(e) => setSearchText(e.target.value)}
            />
            {/* add to button onClick={handleSearch} */}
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
                  // value={distance}
                  // onChange={(e) => setDistance(e.target.value)}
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
                  // value={size}
                  // onChange={(e) => setSize(e.target.value)}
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
                  // value={minPrice}
                  // onChange={(e) => setMinPrice(e.target.value)}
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
                  // value={maxPrice}
                  // onChange={(e) => setMaxPrice(e.target.value)}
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
