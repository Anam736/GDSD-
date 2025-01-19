import React from "react";
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Disclaimer from '../components/Disclaimer';
import Chatbox from "../chatbox/chatbox";
import { useNavigate } from "react-router-dom";
import "./Listings/AdminListings.css";

const Dashboard = () => {
  const navigate = useNavigate();

  const goToAdminListings = () => {
    navigate("/adminListings");
  };

  return (
    <div>
      <Disclaimer />
      <Header />
      <div className="container my-4">
        <div className="nav nav-tabs mb-3">
          <button className="tab">Students</button>
          <button className="tab">Landlords</button>
          <button className="tab" onClick={goToAdminListings}>Listings</button>
        </div>

        <div className="input-group mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search Entry..."
          />
          <button className="btn btn-secondary">Search</button>
        </div>
        
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
