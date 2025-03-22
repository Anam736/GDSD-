import React, { useEffect, useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import "./Landlords.css";
import Footer from "../../footer";
import Header from "../../header";
import Disclaimer from '../../components/Disclaimer';
import { useNavigate } from "react-router-dom";
import "../../styles/BugFix.css";

function Landlords() {
  const [landlords, setLandlords] = useState([]);
  const navigate = useNavigate();

  // Navigation handlers
  const goToStudents = () => navigate("/Students");
  const goToLandlords = () => navigate("/Landlords");
  const goToListings = () => navigate("/adminListings");
  const goToView = (username) => navigate(`/ViewL/${username}`);


  // Fetch students from backend
  useEffect(() => {
    const fetchLandlords = async () => {
      try {
        console.log("Fetching all users...");
        const res = await fetch('/api/users/all');
        const data = await res.json();
        console.log("All users received:", data);
  
        // Filter only users with userType === "student"
        const landlordsOnly = data.filter(user => user.userType === "landlord");
        console.log("Filtered landlords:", landlordsOnly);
  
        setLandlords(landlordsOnly);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
  
    fetchLandlords();
  }, []);
  

  // Handle button actions
  const handleAction = (landlordUsername, landlordId, action) => {
    fetch("/api/users/ban?username=" + landlordUsername, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })
    .then(response => {
      if (!response.ok) throw new Error('Failed to update student');
      return response.json();
    })
    .then(() => {
      alert(`Landlord ${action}d successfully!`);
      setLandlords(landlords.filter(landlord => landlord.id !== landlordId)); // Remove from list if approved/rejected
    })
    .catch(error => console.error('Error:', error));
  };

  return (
    <div>
      <Disclaimer />
      <Header />
      <div className="bugfix">
        <div className="container my-4">
          {/* Navigation Tabs */}
          <div className="d-flex justify-content-between mb-3">
            <div className="nav nav-tabs">
              <div className="tabs">
                <button className="tab btn btn-outline-primary me-2" onClick={goToStudents}>Students</button>
                <button className="tab btn btn-outline-primary me-2" onClick={goToLandlords}>Landlords</button>
                <button className="tab btn btn-outline-primary" onClick={goToListings}>Listings</button>
              </div>
            </div>
          </div>

          <h2 className="mb-4">Registered Landlords</h2>
          {landlords.length === 0 ? (
            <p>No landlords found.</p>
          ) : (
            <div className="listings">
              {landlords.map(landlord => (
                <div key={landlord.id} className="listing-item card p-3 mb-3">
                  <span>{landlord.username} - {landlord.email}</span>
                  <div className="actions mt-2">
                  <button className="action-btn btn btn-primary m-1" onClick={() => goToView(landlord.username)}>View</button>
                      <button className="action-btn btn btn-danger m-1" onClick={() => handleAction(landlord.username, landlord.id, 'ban')}>Ban</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Landlords;

