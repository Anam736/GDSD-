import React from "react";
import { Link } from "react-router-dom";
import "./Listings/AdminListings.css";

const Dashboard = () => {
  return (
    <div className="admin-listings">
      <div className="tabs">
        <Link to="/students" className="tab">
          Students
        </Link>

        <Link to="/landlords" className="tab">
          Landlords
        </Link>

        <Link to="/listings" className="tab">
          Listings
        </Link>
      </div>

      <div className="search-bar">
        <input type="text" placeholder="Search Entry..." />
        <button>Search</button>
      </div>
    </div>
  );
};

export default Dashboard;
