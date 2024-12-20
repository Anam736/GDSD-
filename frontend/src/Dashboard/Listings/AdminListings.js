import React, { useState } from "react";
import Footer from "../../footer";
import Header from "../../header";
import Chatbox from "../../chatbox/chatbox";
import Disclaimer from '../../components/Disclaimer';
import { useNavigate } from "react-router-dom";
import "./AdminListings.css";

const AdminListings = () => {
  const [listings, setListings] = useState([
    { id: 1, name: "Pending Listing 1" },
    { id: 2, name: "Pending Listing 2" },
    { id: 3, name: "Pending Listing 3" },
    { id: 4, name: "Pending Listing 4" },
  ]);

  const navigate = useNavigate();

  const goToAdminListings = () => {
    navigate("/adminListings");
  };

  const goToAdminDash = () => {
    navigate("/admin");
  }

  const goToListing = () => {
    navigate("/listing");
  }

  const handleAction = (id, action) => {
    console.log(`Listing ID: ${id}, Action: ${action}`);
  };

  return (
    <div className="admin-listings">
      <Disclaimer />
      <Header />
      <div className="tabs">
        <button className="tab">Students</button>
        <button className="tab">Landlords</button>
        <button className="tab" onClick={goToAdminListings}>Listings</button>
        <button className="tab dashboard-tab" onClick={goToAdminDash}>Listings</button>
      </div>

      <div className="search-bar">
        <input type="text" placeholder="Search Entry..." />
        <button>Search</button>
      </div>

      <div className="listings">
        {listings.map((listing) => (
          <div key={listing.id} className="listing-item">
            <span>{listing.name}</span>
            <div className="actions">
              <button
                className="action-btn view"
                onClick={goToListing}
              >
                View
              </button>
              <button
                className="action-btn approve"
                onClick={() => handleAction(listing.id, "approved")}
              >
                Approve
              </button>
              <button
                className="action-btn reject"
                onClick={() => handleAction(listing.id, "rejected")}
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
      <Footer />
      <Chatbox />;
    </div>
  );
};

export default AdminListings;
