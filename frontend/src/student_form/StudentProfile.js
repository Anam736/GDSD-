import React, { useState, useEffect } from "react";
import "./StudentProfile.css";
import Footer from "../footer";
import Header from "../header";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Disclaimer from '../components/Disclaimer';

const StudentProfile = () => {

  const [user, setUser] = useState("");
  const location = useLocation();
  const studentUsername = location.state?.username || sessionStorage.getItem("username");
  const isStudentViewing = studentUsername === sessionStorage.getItem("username");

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
  }, [studentUsername])

  const navigate = useNavigate();

  const goToStudentForm = () => navigate("/studentForm");
  const goToFavorite = () => {
    navigate("/favoriteListings");
  };

  const goToUserReport = () => {
    navigate("/UserReport");
  };

  return (
    <div>
      <Disclaimer />
      <Header />
      <div className="profile-buttons-container">
        {!isStudentViewing && <button className="report-button" onClick={goToUserReport}>Report a user</button>}
        {isStudentViewing && <button className="favorite-button" onClick={goToFavorite}>Favorite listings</button>}
      </div>
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar">
            <img src="" alt="Profile" />
          </div>
          <div className="profile-details">
            <h2>{user.lastName}, {user.firstName}</h2>
            <p>Student</p>
            <p>Member since June 2024</p>
            <div className="profile-review">
              ★★★★☆ <span>(4.6 / 5 from 77 Reviews)</span>
            </div>
          </div>
          {isStudentViewing && <button className="edit-button" onClick={goToStudentForm}>Edit</button>}
        </div>

        <div className="profile-content">
          <div className="profile-box">
            <h3>Personal Information</h3>
            <p>
              <strong>Date of Birth:</strong>{user.doB}
            </p>
            <p>
              <strong>Gender:</strong>{user.gender}
            </p>
            <p>
              <strong>Contact Number:</strong>{user.contactNumber}
            </p>
            <p>
              <strong>E-Mail Address:</strong>{user.email}
            </p>
          </div>

          <div className="profile-box">
            <h3>Academic Information</h3>
            <p>
              <strong>Program of Study:</strong>{user.studyProgram}
            </p>
            <p>
              <strong>Semester of Study:</strong>{user.semester}
            </p>
            <p>
              <strong>Matriculation Number:</strong>{user.matNr}
            </p>
          </div>

          <div className="profile-box">
            <h3>Housing Preference</h3>
            <p>
              <strong>Preferred Room Type:</strong>{user.roomType}
            </p>
            <p>
              <strong>Budget Range:</strong>{user.budget}
            </p>
            <p>
              <strong>Smoking Preference:</strong>{user.smoking ? "Yes" : "No"}
            </p>
            <p>
              <strong>Pets:</strong>{user.pets}
            </p>
            <p>
              <strong>Roommate Gender Preference:</strong>{user.roomateGender}
            </p>
          </div>

          <div className="profile-box">
            <h3>Documents Uploaded</h3>
            <p>StudentID.jpg</p>
            <p>EnrollmentCertificate.pdf</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default StudentProfile;
