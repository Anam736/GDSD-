// src/Login.js

import React, { useState } from 'react';
import './Login.css';  // Import the CSS file for styling

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log({ username, password, rememberMe });
    // Here, you can later send these values to the backend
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
  );
}

export default Login;
