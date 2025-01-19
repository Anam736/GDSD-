// src/Register.js

import React, { useState } from 'react';
import './Register.css';  // Import the CSS for styling
import { useNavigate } from "react-router-dom";
import Disclaimer from './components/Disclaimer';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userType, setUserType] = useState({
    student: true,
    landlord: false
  });

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const selectedUserType = userType.student ? 'student' : userType.landlord ? 'landlord' : '';

    try {
      if(userType.student && !email.endsWith(".hs-fulda.de")) {
        alert("Only Students from the Hochschule Fulda are allowed to register. Please enter a valid Hochschule Email.");
        return;
      }
      const pwLength = password.length >= 12;
      const pwLowerCase = /[a-z]/.test(password);
      const pwUpperCase = /[A-Z]/.test(password);
      const pwSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
      if(!(pwLength && pwLowerCase && pwUpperCase && pwSpecialChar)) {
        var alertText = "Please use a save password. Your chosen password:\n";
        if(!pwLength) 
          alertText = alertText + "- Isnt at least 12 characters long.\n"; 
        if(!pwLowerCase)
          alertText = alertText + "- Doesnt contain a lowercase character.\n";
        if(!pwUpperCase)
          alertText = alertText + "- Doesnt contain an uppercase character.\n";
        if(!pwSpecialChar)
          alertText = alertText + "- Doesnt contain a special character.\n";
        alert(alertText);
        return;
      }
      const encoder = new TextEncoder();
      const data = encoder.encode(password);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashPassword = hashArray.map(byte => byte.toString(16).padStart(2, "0")).join("");
      const response = await fetch('/api/users/registration', {
        method: 'POST', // Ensure POST method is specified
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username,
          email: email,
          password: hashPassword,
          userType: selectedUserType,
        }),
      });
      if (!response.ok) { throw new Error('Network response was not ok'); }
      const result = await response.json();

      if (result) {
        navigate("/");
      } else {
        alert("Registration failed. Username might already be taken.");
      }
    } catch (error) {
      console.error('Error:', error);  // Log error to console
      alert("An error occurred. Please try again.");
    }
    
  };

  const handleUserTypeChange = (event) => {
    const { name } = event.target;
    setUserType({
      student: name  === "student",
      landlord: name === "landlord",
    });
  };

  return (
    <div className="login-container">
      <Disclaimer/>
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
