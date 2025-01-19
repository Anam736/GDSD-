import React, { useState, useEffect } from "react";
import "./LandlordForm.css";
import Footer from "../footer";
import Header from "../header";
import { useNavigate } from "react-router-dom";
import Disclaimer from '../components/Disclaimer';

function LandlordForm() {

  const [user, setUser] = useState("");
  
    const fetchUser = async () => {
      const response = await fetch("/api/users/get?username=" + sessionStorage.getItem("username"));
      if(!response.ok) {
        throw new Error("Error loading user");
      }
      const data = await response.json();
      setUser(data);
    };
  
    useEffect(() => {
      fetchUser();
    }, []);

    useEffect(() => {
      if (user) {
        setFormData({
          username: user.username || "",
          lastName: user.lastName || "",
          firstName: user.firstName || "",
          dateOfBirth: user.doB || "",
          gender: user.gender || "",
          contactNumber: user.contactNumber || "",
          email: user.email || "",
        });
      }
    }, [user]);

  const navigate = useNavigate();

  const goToLandlordProfile = () => navigate("/landlordProfile");

  const [formData, setFormData] = useState({
    username: "",
    lastName: "",
    firstName: "",
    dateOfBirth: "",
    gender: "",
    contactNumber: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  /*const handleFileUpload = (e) => {
    setFormData({
      ...formData,
      documents: e.target.files[0],
    });
  };*/

  const validateForm = () => {
    const newErrors = {};
    if (!formData.lastName.trim()) console.log("Last name is required");
    if (!formData.firstName.trim()) console.log("First name is required");
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      console.log("Valid email is required");
    if (!formData.contactNumber.trim())
      console.log("Contact number is required");

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {

      const formDataToSend = new FormData();

        // Append text fields
        for (const key in formData) {
          if (key !== "files") {
            formDataToSend.append(key, formData[key]);
          }
        }

      try {
        // Send to Backend
        const response = await fetch("http://localhost:8080/api/users/changeUserInfo", {
          method: "POST",
          body: formDataToSend,
        });
    
        if (response.ok) {
          console.log("Submitted data:", formDataToSend);
        } else {
          console.error("Failed to save User Info:", response.statusText);
        }
      } catch (error) {
        console.error("Error connecting to backend:", error);
      } finally {
        goToLandlordProfile();
      }
    }
  };

  return (
    <div>
      <Disclaimer />
      <Header />
      <div className="landlord-profile-form-container">
        <div className="landlord-sidebar">
          <h2>Edit your Profile</h2>
          <div className="landlord-profile-picture">
            <input
              type="file"
              id="profile-picture"
              style={{ display: "none" }}
            />
            <label htmlFor="profile-picture">Upload Profile Picture</label>
          </div>
        </div>
        <div className="landlord-form">
          <form onSubmit={handleSubmit}>
            <section>
              <h2>Personal Information</h2>
              <label>
                First Name:
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </label>
              <label>
                Last Name:
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </label>
              <label>
                Date of Birth:
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                />
              </label>
              <label>
                Gender:
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </label>
              <label>
                Contact Number:
                <input
                  type="text"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                />
              </label>
              <label>
                Email Address:
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </label>
            </section>

            <section>
              <h2>Upload Documents</h2>
              <label>
                Upload Documents:
                <input type="file" name="documents"/>
              </label>
              <small>*Only JPG, PNG, PDF, DOCX supported</small>
            </section>

            <div className="form-actions">
              <button type="button" className="back-button" onClick={goToLandlordProfile}>
                Back
              </button>
              <button type="submit" className="save-button">
                Save
              </button>
            </div>
          </form>
        </div> 
      </div>
      <Footer />
    </div>
  );
}

export default LandlordForm;
