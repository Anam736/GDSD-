import React from "react";
import "./Dashboard.css";
import Header from '../header.js';
import Footer from '../footer.js';
import Disclaimer from '../components/Disclaimer';
import { useNavigate } from "react-router-dom";
import "./Listings/AdminListings.css";
import "../styles/BugFix.css";

const Dashboard = () => {
  const navigate = useNavigate();

  const goToAdminListings = () => {
    navigate("/adminListings");
  };

  const goToStudents = () => {
    navigate("/Students");
  };

  const goToLandlords = () => {
    navigate("/Landlords");
  };

  const goToReports = () => {
    navigate("/AdminReport");
  };

  return (
    <div>
      <Disclaimer />
      <Header />
      <div className="bugfix">
        <div className="container my-4">
          <div className="nav nav-tabs mb-3">
            <div className = "tabs">
              <button className="tab" onClick={goToStudents}>Students</button>
              <button className="tab" onClick={goToLandlords}>Landlords</button>
              <button className="tab" onClick={goToAdminListings}>Listings</button>
              <button className="tab reports-tab" onClick={goToReports}>Reports</button>
            </div>
          </div>

          <div className="input-group mb-4">
            <input
              type="text"
              className="form-control m-0"
              placeholder="Search Entry..."
            />
            <button className="btn btn-secondary">Search</button>
          </div>
          
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
