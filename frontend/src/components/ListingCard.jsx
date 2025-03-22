import React, { useState, useEffect } from "react";
import "../styles/ListingCard.css";

const ListingCard = ({ listing, onClick }) => {
  const isStudent = sessionStorage.getItem("userType") === "student";
  const pictureURL = window.location.origin + "/" + listing.media?.[0]?.path;
  const [isFavorited, setIsFavorited] = useState(false);
  const [usersFavoriteListings, setUsersFavoriteListings] = useState([]);

  useEffect(() => {
    const username = sessionStorage.getItem("username");
    if (!username) {
      return;
    }
    console.log(username);

    fetch(`/api/users/getFavorites?username=${username}`)
      .then((response) => response.json())
      .then((data) => {
        setUsersFavoriteListings(data);
      })
      .catch((error) => console.error("Error fetching favorites:", error));
  }, []);

  useEffect(() => {
    if (
      usersFavoriteListings.some((fav) => fav.listingID === listing.listingID)
    ) {
      setIsFavorited(true);
    } else {
      setIsFavorited(false);
    }
  }, [usersFavoriteListings, listing.listingID]);

  const handleFavoriteClick = (event) => {
    event.stopPropagation();

    const username = sessionStorage.getItem("username");

    const isAlreadyFavorite = usersFavoriteListings.some(
      (fav) => fav.listingID === listing.listingID
    );

    const url = isAlreadyFavorite
      ? "/api/users/deleteFavorite"
      : "/api/users/addFavorite";

    const method = isAlreadyFavorite ? "DELETE" : "POST";

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        listingID: Number(listing.listingID),
      }),
    })
      .then((response) => response.text())
      .then(() => {
        setIsFavorited(!isAlreadyFavorite);

        setUsersFavoriteListings((prevFavorites) =>
          isAlreadyFavorite
            ? prevFavorites.filter((fav) => fav.listingID !== listing.listingID)
            : [...prevFavorites, { listingID: listing.listingID }]
        );
      })
      .catch((error) => {
        console.error("Error handling favorite:", error);
      });
  };

  return (
    <section className="property-list">
      <div
        onClick={() => onClick(listing)}
        style={{
          cursor: "pointer",
        }}
      >
        <div className="property-card">
          <div className="property-img">
            <img
              src={
                listing.media?.[0]?.path.includes("exampleBuilding.jpg")
                  ? pictureURL
                  : window.location.origin +
                    "/api/media?id=" +
                    listing.media?.[0]?.id
              }
            />
            {isStudent && (
              <div className="heart-icon" onClick={(e) => e.stopPropagation()}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill={isFavorited ? "red" : "currentColor"}
                  className={isFavorited ? "bi bi-heart-fill" : "bi bi-heart"}
                  viewBox="0 0 16 16"
                  onClick={handleFavoriteClick}
                >
                  {isFavorited ? (
                    <path
                      fillRule="evenodd"
                      d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"
                    />
                  ) : (
                    <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
                  )}
                </svg>
              </div>
            )}
          </div>
          <div className="property-info">
            <h4>{listing.title}</h4>
            <span>Rating: 4.5</span>
            <p>{listing.address}</p>
            <p>Size: {listing.size} sq m</p>
            <h10>Total Rent: {listing.price} EUR</h10>
            <div className="property-actions">
              <a href="#">+Compare</a>
              <a href="#">Details</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ListingCard;
