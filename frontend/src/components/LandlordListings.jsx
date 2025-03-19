import React, { useState, useEffect, use } from "react";
import ListingCard from "./ListingCard";
import { useNavigate } from "react-router-dom";

const LandlordListings = (landlordUsername) => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const usernameofSession = useState(
    sessionStorage.getItem("username")
  );
  const isLandlordViewing = usernameofSession[0] === landlordUsername.landlordUsername;
  const navigate = useNavigate();
  const goToListing = (listing) => navigate("/listing/" + listing.listingID);
  const goToCreateListing = () => navigate("/createListing");

  // on load
  useEffect(() => {
    const loadListings = async () => {
      try {
        const response = await fetch(
          "/api/listings/getLandlordListings?username=" +
            landlordUsername.landlordUsername,
          {
            method: "GET",
          }
        );
        if (response.ok) {
          const data = await response.json();
          console.log("Listings loaded successfully:", data);
          setListings(data);
        } else {
          console.error("Failed to load listings:", response.statusText);
        }
      } catch (error) {
        console.error("Error connecting to backend:", error);
      }
    };
    loadListings();
    setLoading(false);
  }, [landlordUsername.landlordUsername]);

  if (loading) return <p>Loading listings...</p>;

  return (
    <div>
      {listings.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          No results found. Create a new one <a onclick={goToCreateListing}></a>
          !
        </p>
      ) : (
        <>
          {listings.some((listing) => !listing.approved) &&
            isLandlordViewing && (
              <h2
                style={{
                  textAlign: "center",
                  margin: "20px 0",
                  color: "orange",
                }}
              >
                Pending
              </h2>
            )}
          {isLandlordViewing && (
            <>
              {listings
                .filter((listing) => !listing.approved)
                .map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    onClick={() => goToListing(listing)}
                  />
                ))}
            </>
          )}
          {listings.some((listing) => listing.approved) &&
            isLandlordViewing && (
              <h2
                style={{
                  textAlign: "center",
                  margin: "20px 0",
                  color: "green",
                }}
              >
                Approved
              </h2>
            )}
          {listings
            .filter((listing) => listing.approved)
            .map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                onClick={() => goToListing(listing)}
              />
            ))}
        </>
      )}
    </div>
  );
};

export default LandlordListings;
