import React, { useState, useEffect } from "react";
import ListingCard from './ListingCard'; 
import SearchContainer from './SearchContainer'; 
import { getAllListings, searchListings } from "../listings";

const Listings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    text: '',
    minPrice: 0,
    maxPrice: 50000,
    distance: '',
    size: '',
  });

  //TODO do this into a Promise
  const fetchListings = async () => {
    try {
      setLoading(true);
      const response = await searchListings(filters);
      setListings(response);
    } catch (error) {
      console.error("Error fetching the listings:", error);
    } finally {
      setLoading(false);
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
      <SearchContainer setFilters={setFilters} />
      <div>
        {listings.length === 0 ? (
          <p style={{ textAlign: "center" }}>No results found. Start a new search!!!</p>
        ) : (
          listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))
        )}
      </div>
    </div>
  );
};

export default Listings;
