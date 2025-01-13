import React from "react";
import "./LandlordProfile.css";

const LandlordProfile = () => {
  const handleProfilePictureClick = () => {
    document.getElementById("fileInput").click();
  };

  return (
    <div className="landlord-container">
      <div className="landlord-header">
        <div className="landlord-avatar" onClick={handleProfilePictureClick}>
          <img src="" alt="Profile" />
        </div>
        <input
          type="file"
          id="fileInput"
          style={{ display: "none" }}
          accept="image/*"
        />
        <div className="landlord-details">
          <h2>Last name, First name</h2>
          <p>Landlord</p>
          <p>Member since May 2024</p>
          <div className="landlord-review">
            ★★★★☆ <span>(4.6 / 5 from 77 Reviews)</span>
          </div>
        </div>
      </div>

      <div className="landlord-buttons">
        <button className="favorites-button">Posted Apartments</button>
        <button className="compare-button">Review</button>
        <button className="report-button">Report</button>
      </div>

      <div className="landlord-content">
        <div className="landlord-box">
          <h3>Personal Information</h3>
          <p>Name: Last name, First name</p>
          <p>Date of Birth:</p>
          <p>Gender:</p>
          <p>Contact Number:</p>
          <p>E-Mail Address:</p>
        </div>

        <div className="landlord-box">
          <h3>Academic Information</h3>
          <p>Program of Study:</p>
          <p>Semester of Study:</p>
          <p>Matriculation Number:</p>
        </div>

        <div className="landlord-box">
          <h3>Documents Uploaded</h3>
          <p>Apartment_1.jpg</p>
          <p>Certificate.pdf</p>
        </div>
      </div>
    </div>
  );
};

export default LandlordProfile;
