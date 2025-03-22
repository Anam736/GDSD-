import React, { useState, useEffect } from "react";
import "./LandlordProfile.css";
import Footer from "../footer";
import Header from "../header";
import Disclaimer from '../components/Disclaimer';
import LandlordListings from '../components/LandlordListings';
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const LandlordProfile = () => {
  const [user, setUser] = useState("");
  const location = useLocation();
  const landlordUsername = location.state?.username || sessionStorage.getItem("username");
  const isLandlordViewing = landlordUsername === sessionStorage.getItem("username");


  const fetchUser = async () => {
    const response = await fetch("/api/users/get?username=" + sessionStorage.getItem("username"));
    if (!response.ok) {
      throw new Error("Error loading user");
    }
    const data = await response.json();
    setUser(data);
  };

  useEffect(() => {
    fetchUser();
  }, [landlordUsername])

  const navigate = useNavigate();

  const goToLandlordForm = () => navigate("/landlordForm");
  
    const goToUserReport = () => {
      navigate("/UserReport");
    };


  return (
    <div>
      <Disclaimer />
      <Header />
      <div className="landlord-container">

        <div className="landlord-header">
          <div className="landlord-avatar">
            <img src="" alt="Profile" />
          </div>
          <div className="landlord-details">
            <h2>{user.lastName}, {user.firstName}</h2>
            <p>Landlord</p>
            <p>Member since January 2025</p>
            <div className="landlord-review">
              ★★★★☆ <span>(4.6 / 5 from 77 Reviews)</span>
            </div>
          </div>
          {isLandlordViewing && <button className="edit-button" onClick={goToLandlordForm}>Edit</button>}
        </div>
        <button className="edit-button" onClick={goToLandlordForm}>Edit</button>
          {isLandlordViewing && <button className="report-button" onClick={goToUserReport}>Report a user</button>}
      </div>
      <div>
        <div className="landlord-content">
          <div className="landlord-box">
            <h3>Personal Information</h3>
            <p>Date of Birth: {user.doB}</p>
            <p>Gender: {user.gender}</p>
            <p>Contact Number: {user.contactNumber}</p>
            <p>E-Mail Address: {user.email}</p>
          </div>

          <div className="landlord-box">
            <h3>Documents Uploaded</h3>
            <p>Certificate.pdf</p>
          </div>
        </div>
      </div>
      <h3 className="landlord-listings">Posted Listings</h3>
      <LandlordListings landlordUsername={landlordUsername}
      />
      <Footer />
    </div>
  );
};

export default LandlordProfile;
