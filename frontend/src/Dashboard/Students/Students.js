import React, { useEffect, useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import "./Students.css";
import Footer from "../../footer";
import Header from "../../header";
import Disclaimer from '../../components/Disclaimer';
import { useNavigate } from "react-router-dom";
import "../../styles/BugFix.css";

function Students() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  const goToStudents = () => navigate("/Students");
  const goToLandlords = () => navigate("/Landlords");
  const goToListings = () => navigate("/adminListings");
  const goToView = (username) => navigate(`/View/${username}`);


  // Fetch students from backend
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        console.log("Fetching all users...");
        const res = await fetch('/api/users/all');
        const data = await res.json();
        console.log("All users received:", data);
  
        // Filter only users with userType === "student"
        const studentsOnly = data.filter(user => user.userType === "student");
        console.log("Filtered students:", studentsOnly);
  
        setStudents(studentsOnly);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
  
    fetchStudents();
  }, []);
  

  // Handle button actions
  const handleAction = (studentUsername, studentId, action) => {
    fetch("/api/users/ban?username=" + studentUsername, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })
    .then(response => {
      if (!response.ok) throw new Error('Failed to update student');
      return response.json();
    })
    .then(() => {
      alert(`Student ${action}d successfully!`);
      setStudents(students.filter(student => student.id !== studentId)); // Remove from list if approved/rejected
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

          <h2 className="mb-4">Registered Students</h2>
          {students.length === 0 ? (
            <p>No students found.</p>
          ) : (
            <div className="listings">
              {students.map(student => (
                <div key={student.id} className="listing-item card p-3 mb-3">
                  <span>{student.username} - {student.email}</span>
                  <div className="actions mt-2">
                  <button className="action-btn btn btn-primary m-1" onClick={() => goToView(student.username)}>View</button>
                      <button className="action-btn btn btn-danger m-1" onClick={() => handleAction(student.username, student.id, 'ban')}>Ban</button>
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

export default Students;

