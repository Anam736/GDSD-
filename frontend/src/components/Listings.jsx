import React, { useState, useEffect } from "react";
import ListingCard from "./ListingCard";
import SearchContainer from "./SearchContainer";
import MapSearch from "../MapBasedSearch/mapSearch";
import { getAllListings, searchListings } from "../listings";
import { useNavigate } from "react-router-dom";

const Listings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    text: "",
    minPrice: 0,
    maxPrice: 9999,
    distance: "",
    size: "",
    available: "",
    furnished: "",
  });
  const [useMap, setUseMap] = useState(false);

  const changeUseMap = () => {
    setUseMap(prevState => !prevState);
  };

  const navigate = useNavigate();

  const goToListing = (listing) => {
    navigate("/listing/" + listing.listingID);
  };

  //fetch listings
  const fetchListings = () => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      searchListings(filters)
        .then((response) => {
          setListings(response);
          resolve(response);
        })
        .catch((error) => {
          console.error("Error fetching the listings:", error);
          reject(error);
        })
        .finally(() => {
          setLoading(false);
        });
    });
  };

  // on load
  useEffect(() => {
    const loadListings = async () => {
      const data = await getAllListings();
      setListings(data);
    };
    loadListings();
  }, []);

  //refetch
  useEffect(() => {
    fetchListings();
  }, [filters]);

  if (loading) return <p>Loading listings...</p>;

  return (
    <div>
      <SearchContainer setFilters={setFilters} changeUseMap={changeUseMap} />
      {useMap ? <MapSearch listings={listings}/> : 
        <div>
          {listings.length === 0 ? (
            <p style={{ textAlign: "center" }}>
              No results found. Start a new search!!!
            </p>
          ) : (
            listings.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                onClick={() => goToListing(listing)}
              />
            ))
          )}
        </div>
      }
    </div>
  );
};

export default Listings;
