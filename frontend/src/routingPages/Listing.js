import React, { useState } from 'react';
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
          <ListingCardDetail />
          <Details />
          <Amenities />
          <Map />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Listing;
