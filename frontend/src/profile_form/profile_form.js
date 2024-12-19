import React, { useState } from "react";
import "./profile_form.css";

function ProfileForm() {
  const [formData, setFormData] = useState({
    lastName: "",
    firstName: "",
    dateOfBirth: "",
    gender: "",
    contactNumber: "",
    email: "",
    programOfStudy: "",
    semester: "",
    matriculationNumber: "",
    preferredRoomType: "",
    smokingPreference: "",
    pets: "",
    roommateGenderPreference: "",
    budgetRange: "",
    emergencyContactName: "",
    emergencyContactRelationship: "",
    emergencyContactNumber: "",
    emergencyContactEmail: "",
    documents: null,
    termsAgreed: false,
    privacyPolicyAgreed: false,
  });

  const [errors, setErrors] = useState({});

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
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Valid email is required";
    if (!formData.contactNumber.trim())
      newErrors.contactNumber = "Contact number is required";
    if (!formData.termsAgreed)
      newErrors.termsAgreed = "You must agree to the terms and services";
    if (!formData.privacyPolicyAgreed)
      newErrors.privacyPolicyAgreed = "You must understand the privacy policy";
    if (!formData.documents) newErrors.documents = "Please upload a document";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Submitted data:", formData);
    }
  };

  return (
    <div className="profile-form-container">
      <div className="profile-sidebar">
        <h2>Complete Your Profile</h2>
        <div className="profile-picture">
          <input
            type="file"
            id="profile-picture"
            style={{ display: "none" }}
            onChange={handleFileUpload}
          />
          <label htmlFor="profile-picture">Upload Profile Picture</label>
        </div>
      </div>
      <div className="profile-form">
        <form onSubmit={handleSubmit}>
          <section>
            <h2>I. Personal Information</h2>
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
            <h2>II. Academic Information</h2>
            <label>
              Program of Study:
              <input
                type="text"
                name="programOfStudy"
                value={formData.programOfStudy}
                onChange={handleChange}
              />
            </label>
            <label>
              Semester of Study:
              <input
                type="number"
                name="semester"
                value={formData.semester}
                onChange={handleChange}
              />
            </label>
            <label>
              Matriculation Number:
              <input
                type="text"
                name="matriculationNumber"
                value={formData.matriculationNumber}
                onChange={handleChange}
              />
            </label>
          </section>

          <section>
            <h2>III. Housing Preferences</h2>
            <label>
              Preferred Room Type:
              <input
                type="text"
                name="preferredRoomType"
                value={formData.preferredRoomType}
                onChange={handleChange}
              />
            </label>
            <label>
              Budget Range:
              <input
                type="number"
                name="budgetRange"
                value={formData.budgetRange}
                onChange={handleChange}
              />
            </label>
            <label>
              Smoking Preference:
              <input
                type="text"
                name="smokingPreference"
                value={formData.smokingPreference}
                onChange={handleChange}
              />
            </label>
            <label>
              Pets:
              <input
                type="text"
                name="pets"
                value={formData.pets}
                onChange={handleChange}
              />
            </label>
            <label>
              Roommate Gender Preference:
              <input
                type="text"
                name="roommateGenderPreference"
                value={formData.roommateGenderPreference}
                onChange={handleChange}
              />
            </label>
          </section>

          <section>
            <h2>IV. Emergency Contact</h2>
            <label>
              Contact Name:
              <input
                type="text"
                name="emergencyContactName"
                value={formData.emergencyContactName}
                onChange={handleChange}
              />
            </label>
            <label>
              Relationship:
              <input
                type="text"
                name="emergencyContactRelationship"
                value={formData.emergencyContactRelationship}
                onChange={handleChange}
              />
            </label>
            <label>
              Contact Number:
              <input
                type="text"
                name="emergencyContactNumber"
                value={formData.emergencyContactNumber}
                onChange={handleChange}
              />
            </label>
            <label>
              Email Address:
              <input
                type="email"
                name="emergencyContactEmail"
                value={formData.emergencyContactEmail}
                onChange={handleChange}
              />
            </label>
          </section>

          <section>
            <h2>V. Upload Documents</h2>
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

export default ProfileForm;
