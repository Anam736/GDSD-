import React, { useState, useEffect } from 'react';
import './Favorite.css';

const Favorite = () => {
  const [favoriteListings, setFavoriteListings] = useState([]);

  useEffect(() => {
    const savedFavoriteListings = JSON.parse(localStorage.getItem("favoriteListings")) || [];
    setFavoriteListings(savedFavoriteListings);
  }, []);

  return (
    <div>
      <h2>Favorite Listings</h2>
      {favoriteListings.length === 0 ? (
        <p>You have no favorite listings added yet.</p>
      ) : (
        <ul>
          {favoriteListings.map((listing) => (
            <li key={listing.id}>
              <h3>{listing.title}</h3>
              <p>{listing.description || "No description available"}</p> 
              <p>{listing.price}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Favorite;
