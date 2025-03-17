import React, { useEffect, useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import "./Students.css";
import Footer from "../../footer";
import Header from "../../header";
import Disclaimer from '../../components/Disclaimer';
import { useNavigate } from "react-router-dom";

function Students() {
  const [students, setStudents] = useState([]);

  // Fetch students from backend
  useEffect(() => {
    fetch('/api/users?userType=student') // Change this to your actual endpoint
      .then(res => res.json())
      .then(data => {
        // Extract the array from the object
        if (data.students) {
          setStudents(data.students);
        } else {
          console.error("Unexpected response:", data);
        }
      })
      .catch(error => {
        console.error("Error fetching students:", error);
      });
  }, []);

  // Handle button actions
  const handleAction = (studentId, action) => {
    fetch(`/api/users/${studentId}/${action}`, {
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
    <div className="students-container">
      <h2>Registered Students</h2>
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <div className="listings">
          {students.map(student => (
            <div key={student.id} className="listing-item">
              <span>{student.username} - {student.email}</span>
              <div className="actions">
                <button className="action-btn view" onClick={() => alert(`Viewing ${student.username}`)}>View</button>
                <button className="action-btn approve" onClick={() => handleAction(student.id, 'approve')}>Approve</button>
                <button className="action-btn reject" onClick={() => handleAction(student.id, 'reject')}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Students;
