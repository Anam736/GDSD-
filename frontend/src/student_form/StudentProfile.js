import React, { useState } from "react";
import "./StudentProfile.css";

const StudentProfile = () => {
  const [profileImage, setProfileImage] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  const handleImageClick = () => {
    document.getElementById("imageInput").click();
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar" onClick={handleImageClick}>
          <img src={profileImage || "#"} alt="Profile" />
          <input
            type="file"
            id="imageInput"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: "none" }}
          />
        </div>
        <div className="profile-details">
          <h2>Last name, First name</h2>
          <p>Student</p>
          <p>Member since June 2024</p>
        </div>
        <button className="edit-button">Edit</button>
      </div>

      <div className="profile-buttons">
        <button className="favorites-button">Favorites</button>
        <button className="compare-button">Compare</button>
      </div>

      <div className="profile-content">
        <div className="profile-box">
          <h3>Personal Information</h3>
          <p>
            <strong>Name:</strong> Last name, First name
          </p>
          <p>
            <strong>Date of Birth:</strong>{" "}
          </p>
          <p>
            <strong>Gender:</strong>{" "}
          </p>
          <p>
            <strong>Contact Number:</strong>{" "}
          </p>
          <p>
            <strong>E-Mail Address:</strong>{" "}
          </p>
        </div>

        <div className="profile-box">
          <h3>Academic Information</h3>
          <p>
            <strong>Program of Study:</strong>{" "}
          </p>
          <p>
            <strong>Semester of Study:</strong>{" "}
          </p>
          <p>
            <strong>Matriculation Number:</strong>{" "}
          </p>
        </div>

        <div className="profile-box">
          <h3>Housing Preference</h3>
          <p>
            <strong>Preferred Room Type:</strong>{" "}
          </p>
          <p>
            <strong>Budget Range:</strong>{" "}
          </p>
          <p>
            <strong>Smoking Preference:</strong>{" "}
          </p>
          <p>
            <strong>Pets:</strong>{" "}
          </p>
          <p>
            <strong>Roommate Gender Preference:</strong>{" "}
          </p>
        </div>

        <div className="profile-box">
          <h3>Emergency Contact</h3>
          <p>
            <strong>Contact Name:</strong>{" "}
          </p>
          <p>
            <strong>Relationship:</strong>{" "}
          </p>
          <p>
            <strong>Contact Number:</strong>{" "}
          </p>
          <p>
            <strong>E-Mail Address:</strong>{" "}
          </p>
        </div>

        <div className="profile-box">
          <h3>Documents Uploaded</h3>
          <p>StudentID.jpg</p>
          <p>EnrollmentCertificate.pdf</p>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
