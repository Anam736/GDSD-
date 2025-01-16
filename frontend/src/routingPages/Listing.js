import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './Listing.css';
import Footer from "../footer";
import Header from "../header";
import Disclaimer from '../components/Disclaimer';
import SearchContainer from '../components/SearchContainer';
import ProfileAndIcons from '../components/ProfileAndIcons';
import ListingCardDetail from "../components/ListingCardDetail";
import Map from "../components/Map";
import Amenities from "../components/Amenities";
import Details from "../components/Details";


function Listing() {
  const [isAdmin, setIsAdmin] = useState((sessionStorage.getItem("userType") === "admin"));
  const [isLoading, setLoading] = useState(true);
  const [listing, setListing] = useState(null);

  const {id} = useParams();

  useEffect(() => {
    const getListing = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/listings/getListing?id=' + id);
        if (response.ok) {
          const data = await response.json();
          setListing(data);
        } else {
          console.error("Failed to get listing:", response.statusText);
        }
      } catch (error) {
        console.error("Error getting listing:", error);
      } finally {
        setLoading(false);
      }
    };

    getListing();
  }, [id]); 

  if (isLoading) return <p>Loading listing...</p>;

  return (
    <div className="Filter">
      <Disclaimer />
      <Header />
      {isAdmin === false && (
        <SearchContainer />
      )}
      <div className="container-listing">
        <div className="left-section">
          <ProfileAndIcons />
        </div>
        <div className="right-section">
          <ListingCardDetail listing={listing}/>
          <Details listing={listing}/>
          <Amenities listing={listing}/>
          <Map />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Listing;
