import React from "react";
import "./Listings/AdminListings.css";
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Disclaimer from '../components/Disclaimer';
import Chatbox from "../chatbox/chatbox";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const goToAdminListings = () => {
    navigate("/adminListings");
  };

  return (
    <div className="admin-listings">
      <Disclaimer />
      <Header />
      <div className="tabs">
        <button className="tab">Students</button>
        <button className="tab">Landlords</button>
        <button className="tab" onClick={goToAdminListings}>Listings</button>
      </div>
      <div className="search-bar">
        <input type="text" placeholder="Search Entry..." />
        <button>Search</button>
      </div>
      <Footer />
      <Chatbox />;
    </div>
  );
};

export default Dashboard;
