import React, { useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import Header from '../header.js';
import Footer from '../components/Footer.jsx';
import Disclaimer from '../components/Disclaimer';
import { useNavigate } from "react-router-dom";

const UserReport = () => {
  const [username, setUsername] = useState('');
  const [description, setDescription] = useState('');
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate();

  const goToUserReport = () => {
    navigate("/UserReport");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Step 1: Check if user exists
    try {
      const res = await fetch(`/api/reports/exists/${username}`);
      if (!res.ok) {
        setMessage('Error checking username.');
        return;
      }

      const userExists = await res.json();
      console.log("userExits");
      if (!userExists) {
        setMessage('Username does not exist');
        return;
      }

      const report = { username, description, reason, status: 'open' };
      console.log("done the usercheck", report);
      const reportRes = await fetch('/api/reports/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(report)
      });

      if (reportRes.ok) {
        setMessage('Report submitted successfully');
        setUsername('');
        setDescription('');
        setReason('');
      } else {
        setMessage('Error submitting report');
      }
    } catch (err) {
      console.error('Error:', err);
      setMessage('An error occurred');
    }
  };

  return (
    <>
      <Header />
      <div className="container mt-4">
        <h2>Submit a Report</h2>
        {message && <div className="alert alert-info">{message}</div>}
        <form onSubmit={handleSubmit} className="mb-4">
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea className="form-control" value={description} onChange={(e) => setDescription(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Reason</label>
            <input type="text" className="form-control" value={reason} onChange={(e) => setReason(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary">Submit Report</button>
        </form>
      </div>
      <Disclaimer />
      <Footer />
    </>
  );
};

export default UserReport;
