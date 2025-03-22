import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ProfileAndIcons.css";

const ProfileAndIcons = ({ listing, downloadPDF, headerRef }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    sessionStorage.getItem("userType") !== null
  );
  const [hasWaitlist, setHasWaitlist] = useState(false);
  const [isAdmin, setIsAdmin] = useState(
    sessionStorage.getItem("userType") === "admin"
  );
  const [isLandlord, setIsLandlord] = useState(
    sessionStorage.getItem("userType") === "landlord"
  );
  const [landlord, setLandlord] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notification, setNotification] = useState("");
  const [usersFavoriteListings, setUsersFavoriteListings] = useState([]);

  const navigate = useNavigate();

  // Handle Approve/Reject actions
  const handleAction = async (id, action) => {
    const endpoint =
      action === "approved"
        ? "/api/listings/approve?listingID=" + id
        : "/api/listings/reject?listingID=" + id;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) throw new Error("Failed to " + action + " listing");
    } catch (error) {
      console.error("Error while trying to " + action + " listing: ", error);
    }
  };

  useEffect(() => {
    const getLandlord = async () => {
      try {
        const response = await fetch(
          `/api/users/get?username=${listing.landlordUsername}`
        );
        if (!response.ok) throw new Error("Failed to get landlord data");
        const data = await response.json();
        setLandlord(data);
      } catch (error) {
        console.error("Error while getting landlord data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    getLandlord();

    const username = sessionStorage.getItem("username");
    if (!username) return;

    fetch(`/api/users/getFavorites?username=${username[0]}`)
      .then((response) => response.json())
      .then((data) => setUsersFavoriteListings(data))
      .catch((error) => console.error("Error fetching favorites:", error));
  }, [listing]);

  const handleFavoriteListing = async () => {
    const username = sessionStorage.getItem("username");
    if (!username) return;

    const listingID = listing.listingID;
    const isAlreadyFavorite = usersFavoriteListings.some(
      (fav) => fav.listingID === listingID
    );

    const url = isAlreadyFavorite
      ? "/api/users/deleteFavorite"
      : "/api/users/addFavorite";
    const method = isAlreadyFavorite ? "DELETE" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, listingID }),
      });
      if (!response.ok) throw new Error("Failed to update favorite");

      setUsersFavoriteListings((prevFavorites) =>
        isAlreadyFavorite
          ? prevFavorites.filter((fav) => fav.listingID !== listingID)
          : [...prevFavorites, { listingID }]
      );

      setNotification(
        isAlreadyFavorite ? "Removed from favorites" : "Added to favorites"
      );
      setTimeout(() => setNotification(""), 2000);
    } catch (error) {
      console.error("Error handling favorite:", error);
    }
  };

  const handleOpenMessages = () => {
    if (headerRef?.current) {
      headerRef.current.toggleMessages();
    }
  };

  const isAlreadyFavoriteListing = usersFavoriteListings.some(
    (listingUser) => listingUser.listingID === listing.listingID
  );

  const goToLandlordProfile = () => {
    if (landlord?.username) {
      navigate("/landlordProfile/", { state: { username: landlord.username } });
    }
  };

  if (isLoading) return <p>Loading Data...</p>;

  return (
    <div className="profile-icons">
      <div className="user-card">
        <div className="user-icon">
          <img src="https://via.placeholder.com/50" alt="User Icon" />
        </div>
        <div className="user-info">
          <p
            className="user-name"
            style={{
              cursor: "pointer",
            }}
            onClick={goToLandlordProfile}
          >
            {landlord?.firstName} {landlord?.lastName}
          </p>
        </div>
      </div>
      {isLoggedIn && !isAdmin && (
        <div>
          <div className="action-buttons">
            {!hasWaitlist && (
              <div className="icon-button" onClick={handleOpenMessages}>
                <i className="bi bi-chat-left-text fs-5 mx-2"></i>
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
          {!isLandlord && (
            <div className="bottom-buttons">
              {hasWaitlist && (
                <button className="button">Enter Waitlist</button>
              )}
              <button className="button" onClick={downloadPDF}>
                Save as PDF
              </button>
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
            </div>
          )}
        </div>
      )}
      {isAdmin && (
        <div className="admin-buttons">
          <button
            className="button"
            onClick={() => handleAction(listing.listingID, "approved")}
          >
            Approve
          </button>
          <button
            className="button"
            onClick={() => handleAction(listing.listingID, "rejected")}
          >
            Reject
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileAndIcons;
