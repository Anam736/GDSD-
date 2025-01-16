import React, { useState } from "react";
import "./LandlordForm.css";

function LandlordForm() {
  const [formData, setFormData] = useState({
    lastName: "",
    firstName: "",
    dateOfBirth: "",
    gender: "",
    contactNumber: "",
    email: "",
    propertyAddress: "",
    propertyType: "",
    numberOfUnits: "",
    rentalPriceRange: "",
    allowsPets: "",
    termsAgreed: false,
    privacyPolicyAgreed: false,
    documents: null,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleFileUpload = (e) => {
    setFormData({
      ...formData,
      documents: e.target.files[0],
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.lastName.trim()) console.log("Last name is required");
    if (!formData.firstName.trim()) console.log("First name is required");
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      console.log("Valid email is required");
    if (!formData.contactNumber.trim())
      console.log("Contact number is required");
    if (!formData.termsAgreed)
      console.log("You must agree to the terms and services");
    if (!formData.privacyPolicyAgreed)
      console.log("You must understand the privacy policy");
    if (!formData.documents) console.log("Please upload a document");

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Submitted data:", formData);
    }
  };

  return (
    <div className="landlord-profile-form-container">
      <div className="landlord-sidebar">
        <h2>Landlord Registration</h2>
        <div className="landlord-profile-picture">
          <input
            type="file"
            id="profile-picture"
            style={{ display: "none" }}
            onChange={handleFileUpload}
          />
          <label htmlFor="profile-picture">Upload Profile Picture</label>
        </div>
      </div>
      <div className="landlord-form">
        <form onSubmit={handleSubmit}>
          <section>
            <h2>Personal Information</h2>
            <label>
              Last Name, First Name:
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
            <h2>Property Information</h2>
            <label>
              Property Address:
              <input
                type="text"
                name="propertyAddress"
                value={formData.propertyAddress}
                onChange={handleChange}
              />
            </label>
            <label>
              Property Type:
              <input
                type="text"
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
              />
            </label>
            <label>
              Number of Rental Units:
              <input
                type="number"
                name="numberOfUnits"
                value={formData.numberOfUnits}
                onChange={handleChange}
              />
            </label>
            <label>
              Rental Price Range:
              <input
                type="text"
                name="rentalPriceRange"
                value={formData.rentalPriceRange}
                onChange={handleChange}
              />
            </label>
            <label>
              Allows Pets:
              <select
                name="allowsPets"
                value={formData.allowsPets}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </label>
          </section>

          <section>
            <h2>Upload Documents</h2>
            <label>
              Upload Documents:
              <input type="file" name="documents" onChange={handleFileUpload} />
            </label>
            <small>*Only JPG, PNG, PDF, DOCX supported</small>
            <label>
              <input
                type="checkbox"
                name="termsAgreed"
                checked={formData.termsAgreed}
                onChange={handleChange}
              />
              Agree to Terms and Services
            </label>
            <label>
              <input
                type="checkbox"
                name="privacyPolicyAgreed"
                checked={formData.privacyPolicyAgreed}
                onChange={handleChange}
              />
              Understand Privacy Policy
            </label>
          </section>

          <div className="form-actions">
            <button type="button" className="back-button">
              Back
            </button>
            <button type="submit" className="save-button">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LandlordForm;
