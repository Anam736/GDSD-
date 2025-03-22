import React, { useState, useEffect } from "react";
import ListingCard from "./ListingCard";
import SearchContainer from "./SearchContainer";
import MapSearch from "../MapBasedSearch/mapSearch";
import { getAllListings, searchListings } from "../listings";
import { useNavigate } from "react-router-dom";

const Listings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState(sessionStorage.getItem("username"));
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

  useEffect(() => {
    const fetchUser = async () => {
      try{
        const response = await fetch("/api/users/get?username=" + username);
        if(!response.ok) {
          throw new Error("Error loading user");
        }
        setUser(await response.json());
      } catch (err) {
        console.error(err);
      }
    };

    fetchUser();
  }, []);

  const changeUseMap = () => {
    setUseMap(prevState => !prevState);
  };

  const navigate = useNavigate();

  const goToListing = (listing) => {
    navigate("/listing/" + listing.listingID);
  };

  //fetch listings
  const fetchListings = () => {
    console.log("Calling searchListings with:", filters);
    addToHistory();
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

  const addToHistory = async () => {
    if(!filters.text || filters.text.trim() === "") {
      return;
    } 
    try {
      const response = await fetch("/api/searchHistory/save?userId=" +  user.id + "&query=" + filters.text, {
        method: "POST",
      });
      if (!response.ok) {
        throw new Error("Error saving history");
      }
    } catch (err) {
      console.error(err);
    }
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
      <SearchContainer setFilters={setFilters} changeUseMap={changeUseMap} userId={user?.id} />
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
