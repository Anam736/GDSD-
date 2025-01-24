import React, { useState, useEffect } from "react";
import "./profile_form.css";
import Footer from "../footer";
import Header from "../header";
import Disclaimer from "../components/Disclaimer";
import { useNavigate } from "react-router-dom";

function ProfileForm() {
  const [user, setUser] = useState("");
  const [formData, setFormData] = useState({
    username: "",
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
  });

  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const response = await fetch(
        "/api/users/get?username=" + sessionStorage.getItem("username")
      );
      if (!response.ok) {
        throw new Error("Error loading user");
      }
      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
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
        programOfStudy: user.studyProgram || "",
        semester: user.semester || "",
        matriculationNumber: user.matNr || "",
        preferredRoomType: user.roomType || "",
        smokingPreference: user.smoking || "",
        pets: user.pets || "",
        roommateGenderPreference: user.roomateGender || "",
        budgetRange: user.budget || "",
      });
    }
  }, [user]);

  const goToStudentProfile = () => navigate("/studentProfile");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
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

    if (Object.keys(newErrors).length > 0) {
      alert(Object.values(newErrors).join("\n"));
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      const formDataToSend = new FormData();

      for (const key in formData) {
        formDataToSend.append(key, formData[key]);
      }

      const fileInput = document.querySelector('input[name="documents"]');
      if (fileInput && fileInput.files[0]) {
        formDataToSend.append("documents", fileInput.files[0]);
      }

<<<<<<< Updated upstream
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
=======
      try {
        const response = await fetch("/api/users/changeUserInfo", {
          method: "POST",
          body: formDataToSend,
        });

        if (response.ok) {
          alert("Profile updated successfully!");
>>>>>>> Stashed changes
          goToStudentProfile();
        } else {
          const errorData = await response.json();
          alert(`Failed to save: ${errorData.message || response.statusText}`);
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        alert("An error occurred while saving your data. Please try again.");
      }
    }
  };

  return (
    <div>
      <Disclaimer />
      <Header />
      <div className="profile-form-container">
        <div className="profile-sidebar">
          <h2>Edit your Profile</h2>
          <div className="profile-picture">
            <input
              type="file"
              id="profile-picture"
              style={{ display: "none" }}
            />
            <label htmlFor="profile-picture">Upload Profile Picture</label>
          </div>
        </div>
        <div className="profile-form">
          <form onSubmit={handleSubmit}>
            <section>
              <h2>I. Personal Information</h2>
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
              <h2>IV. Upload Documents</h2>
              <label>
                Upload Documents:
                <input type="file" name="documents" />
              </label>
              <small>*Only JPG, PNG, PDF, DOCX supported</small>
            </section>

            <div className="form-actions">
              <button
                type="button"
                className="back-button"
                onClick={goToStudentProfile}
              >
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

export default ProfileForm;
