import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./AdminListings.css";

const AdminListings = () => {
  const [listings, setListings] = useState([
    { id: 1, name: "Pending Listing 1" },
    { id: 2, name: "Pending Listing 2" },
    { id: 3, name: "Pending Listing 3" },
    { id: 4, name: "Pending Listing 4" },
  ]);

  const handleAction = (id, action) => {
    console.log(`Listing ID: ${id}, Action: ${action}`);
    alert(`Listing ${id} has been ${action}`);
    if (action !== "view") {
      setListings(listings.filter((listing) => listing.id !== id));
    }
  };

  return (
    <div className="admin-listings">
      <div className="tabs">
        <Link to="/students" className="tab">
          Students
        </Link>
        <Link to="/landlords" className="tab">
          Landlords
        </Link>
        <Link to="/listings" className="tab active">
          Listings
        </Link>
        <Link to="/dashboard" className="tab dashboard-tab">
          Dashboard
        </Link>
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
                onClick={() => handleAction(listing.id, "view")}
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
    </div>
  );
};

export default AdminListings;
