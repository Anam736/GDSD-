import React, { useState, useEffect } from "react";
import { getAllListings } from "../listings";
import "../styles/ProfileAndIcons.css";

const ProfileAndIcons = (listing) => {
  const isLoggedIn = sessionStorage.getItem("userType") !== null;
  const hasWaitlist = false;
  const isAdmin = sessionStorage.getItem("userType") === "admin";
  const [listings, setListings] = useState([]);
  const [favoriteListings, setFavoriteListings] = useState([]);
  const [notification, setNotification] = useState("");
  const [currentListing, setCurrentListing] = useState("");
  const [usersFavoriteListings, setUsersFavoriteListings] = useState([]);

  useEffect(() => {

    const username = sessionStorage.getItem("username");
    if (!username) {
      console.log("No username found in session storage.");
      return;
    }

    fetch(`/api/users/getFavorites?username=${username}`)
      .then(response => response.json())
      .then(data => {
        console.log("Fetched favorites:", data);
        setUsersFavoriteListings(data);
      })
      .catch(error => console.error("Error fetching favorites:", error));
  }, []);

  const handleFavoriteListing = () => {
    const loadListings = async () => {
      const data = await getAllListings();
      setListings(data);
    };
    loadListings();

    setCurrentListing(
      listings.find(
        (listingNew) => listingNew.listingID === listing.listing.listingID
      )
    );

    const username = sessionStorage.getItem("username");
    if (!username) {
      console.log("User is not logged in.");
      return;
    }

    if (!currentListing) {
      console.log("Listing not loaded yet. Please try again in a few seconds.");
      return;
    }

    const isAlreadyFavorite = usersFavoriteListings.some(
      (listingUser) => listingUser.listingID === currentListing.listingID
    );
    console.log(isAlreadyFavorite);

    const url = isAlreadyFavorite
      ? "/api/users/deleteFavorite"
      : "/api/users/addFavorite"; 

    const method = isAlreadyFavorite ? "DELETE" : "POST"; 

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        listingID: Number(currentListing.listingID),
      }),
    })
      .then((response) => response.text())
      .then((data) => {
        console.log("Response from backend:", data);

        setListings((prevListings) =>
          prevListings.map((listing) =>
            listing.listingID === currentListing.listingID
              ? { ...listing, isFavorite: !isAlreadyFavorite } 
              : listing
          )
        );

        const message = isAlreadyFavorite
          ? "Removed the listing from your favorites"
          : "Added the listing to your favorites";
        setNotification(message);
        setTimeout(() => setNotification(""), 2000);
      })
      .catch((error) => {
        console.error("Error handling favorite:", error);
      });
  };

  const isAlreadyFavoriteListing = usersFavoriteListings.some(
    (listingUser) => listingUser.listingID === listing.listing.listingID
  );

  return (
    <div className="profile-icons">
      <div className="user-card">
        <div className="user-icon">
          <img src="https://via.placeholder.com/50" alt="User Icon" />
        </div>
        <div className="user-info">
          <p className="user-name">Thomas George</p>
          <p className="member-since">Member since May 2024</p>
        </div>
      </div>
      {(isLoggedIn || isAdmin === false) && (
        <div>
          <div className="action-buttons">
            {hasWaitlist === false && (
              <div className="icon-button">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="25"
                  height="25"
                  fill="black"
                  class="bi bi-chat-square-text"
                  viewBox="0 0 16 16"
                >
                  <path d="M14 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-2.5a2 2 0 0 0-1.6.8L8 14.333 6.1 11.8a2 2 0 0 0-1.6-.8H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM2 0a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2.5a1 1 0 0 1 .8.4l1.9 2.533a1 1 0 0 0 1.6 0l1.9-2.533a1 1 0 0 1 .8-.4H14a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z" />
                  <path d="M3 3.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3 6a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 6m0 2.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5" />
                </svg>
                <p>Message</p>
              </div>
            )}
            <div className="icon-button">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                fill="black"
                class="bi bi-flag"
                viewBox="0 0 16 16"
              >
                <path d="M14.778.085A.5.5 0 0 1 15 .5V8a.5.5 0 0 1-.314.464L14.5 8l.186.464-.003.001-.006.003-.023.009a12 12 0 0 1-.397.15c-.264.095-.631.223-1.047.35-.816.252-1.879.523-2.71.523-.847 0-1.548-.28-2.158-.525l-.028-.01C7.68 8.71 7.14 8.5 6.5 8.5c-.7 0-1.638.23-2.437.477A20 20 0 0 0 3 9.342V15.5a.5.5 0 0 1-1 0V.5a.5.5 0 0 1 1 0v.282c.226-.079.496-.17.79-.26C4.606.272 5.67 0 6.5 0c.84 0 1.524.277 2.121.519l.043.018C9.286.788 9.828 1 10.5 1c.7 0 1.638-.23 2.437-.477a20 20 0 0 0 1.349-.476l.019-.007.004-.002h.001M14 1.221c-.22.078-.48.167-.766.255-.81.252-1.872.523-2.734.523-.886 0-1.592-.286-2.203-.534l-.008-.003C7.662 1.21 7.139 1 6.5 1c-.669 0-1.606.229-2.415.478A21 21 0 0 0 3 1.845v6.433c.22-.078.48-.167.766-.255C4.576 7.77 5.638 7.5 6.5 7.5c.847 0 1.548.28 2.158.525l.028.01C9.32 8.29 9.86 8.5 10.5 8.5c.668 0 1.606-.229 2.415-.478A21 21 0 0 0 14 7.655V1.222z" />
              </svg>
              <p>Report</p>
            </div>
          </div>

          <div className="bottom-buttons">
            {hasWaitlist && <button className="button">Enter Waitlist</button>}
            <button className="button">Save as PDF</button>
            <button className="button" onClick={handleFavoriteListing}>
              <span
                style={{
                  fontWeight: isAlreadyFavoriteListing ? "bold" : "normal",
                }}
              >
                {isAlreadyFavoriteListing ? "Favorited" : "Favorite"}
              </span>
            </button>
            {notification && (
              <p className="notification-favorite">{notification}</p>
            )}
            <button className="button">Add to Compare</button>
          </div>
        </div>
      )}
      {isAdmin && (
        <div className="admin-buttons">
          <button className="button">Approve</button>
          <button className="button">Reject</button>
        </div>
      )}
    </div>
  );
};

export default ProfileAndIcons;
