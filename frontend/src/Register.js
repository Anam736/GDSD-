// src/Register.js

import React, { useState } from 'react';
import './Register.css';  // Import the CSS for styling

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userType, setUserType] = useState({
    student: false,
    landlord: false
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log({ username, email, password, userType });
    // Send these details to the backend for registration
  };

  const handleUserTypeChange = (event) => {
    const { name, checked } = event.target;
    setUserType((prevState) => ({
      ...prevState,
      [name]: checked
    }));
  };

  return (
    <div className="login-container">
      {/* <div className="logo">
        <img src="https://via.placeholder.com/120" alt="StuRent Logo" />
      </div> */}
      <div className="login-box">
        <div className="profile-icon">
        <img src={`${process.env.PUBLIC_URL}/logo.png`} alt="Profile Icon" />
        </div>
        <h2>SIGN UP</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">
              <i className="fas fa-user"></i> Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="USERNAME"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="email">
              <i className="fas fa-envelope"></i> Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="EMAIL"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">
              <i className="fas fa-lock"></i> Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="PASSWORD"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="confirm-password">
              <i className="fas fa-lock"></i> Confirm Password
            </label>
            <input
              type="password"
              id="confirm-password"
              name="confirm-password"
              placeholder="CONFIRM PASSWORD"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <div className="extra-options">
            <label>
              <input
                type="checkbox"
                name="student"
                checked={userType.student}
                onChange={handleUserTypeChange}
              />
              Student
            </label>
            <label>
              <input
                type="checkbox"
                name="landlord"
                checked={userType.landlord}
                onChange={handleUserTypeChange}
              />
              Landlord
            </label>
          </div>
          <button type="submit" className="login-btn">CREATE ACCOUNT</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
