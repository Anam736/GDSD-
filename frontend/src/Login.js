// src/Login.js

import React, { useState } from 'react';
import './Login.css';  // Import the CSS file for styling
import { useNavigate } from "react-router-dom";
import Disclaimer from './components/Disclaimer';
import CryptoJS from 'crypto-js';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log({ username, password, rememberMe });
    try {
      const hashPassword = CryptoJS.SHA256(password).toString(CryptoJS.enc.Hex);
      console.log("hash: " + hashPassword);

      const response = await fetch('/api/users/login', {
        method: 'POST', // Ensure POST method is specified
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: username,
          password: hashPassword,
        
        }),
        // console.log(body.password);
      });
      if (!response.ok) { throw new Error('Network response was not ok'); }
      const userType = await response.text();
      if(userType.startsWith("BANNED!")) {
        alert(userType);
        return;
      }
      const response2 = await fetch('/api/users/getToken?username=' + username, {
          method: 'GET', // Ensure POST method is specified
          headers: {
            'Content-Type': 'application/json'
          },
      });
      const token = await response2.text();
      console.log("Got token: " + token);
      sessionStorage.setItem("authToken", token);
      sessionStorage.setItem("userType", userType);
      sessionStorage.setItem("username", username);
      navigate("/");
    } catch (error) {
      console.error('Error:', error);  // Log error to console
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div>
      <Disclaimer />
    <div className="login-container">
      {/* <div className="logo">
        <img src="https://via.placeholder.com/120" alt="StuRent Logo" />
      </div> */}
      <div className="login-box">
        <div className="profile-icon">
        <img src={`${process.env.PUBLIC_URL}/logo.png`} alt="Profile Icon" />
        </div>
        <h2>LOGIN</h2>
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
          <div className="extra-options">
            <label>
              <input
                type="checkbox"
                name="remember"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
              />
              Remember me?
            </label>
            <a href="#">Forgot password?</a>
          </div>
          <button type="submit" className="login-btn">
            LOGIN
          </button>
        </form>
      </div>
    </div>
    </div>
  );
}

export default Login;
