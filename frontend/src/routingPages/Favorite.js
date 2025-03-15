import React, { useState, useEffect } from 'react';
import ListingCard from '../components/ListingCard';
import './Favorite.css';
import { useNavigate } from "react-router-dom";
import Footer from "../footer";
import Header from "../header";
import Disclaimer from '../components/Disclaimer';

const Favorite = () => {

  const [favoriteListings, setFavoriteListings] = useState([]);

  useEffect(() => {
    const username = sessionStorage.getItem("username");
    if (!username) {
      console.log("No username found in session storage.");
      return;
    }

    fetch(`/api/users/getFavorites?username=${username}`)
      .then(response => response.json())
      .then(data => {
        setFavoriteListings(data);
      })
      .catch(error => console.error("Error fetching favorites:", error));

  }, []);

  const navigate = useNavigate();

  const goToListing = (listing) => {
    navigate("/listing/" + listing.listingID);
  };


  return (
    <div>
    <Disclaimer />
    <Header />
    <div>
      <h2>Favorite Listings</h2>
      {favoriteListings.length === 0 ? (
        <p>You have no favorite listings added yet.</p>
      ) : (
        <ul>
          {favoriteListings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onClick={() => goToListing(listing)}
            />
          ))}
        </ul>
      )}
    </div>
    <Footer />
    </div>
  );
};

export default Favorite;
