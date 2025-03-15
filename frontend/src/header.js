import React, { useState, useEffect, useImperativeHandle, forwardRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import './header.css';
import Chatbox from "./chatbox/chatbox";



const Header = forwardRef((props, ref) => {
  const navigate = useNavigate();
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [username, setUsername] = useState(sessionStorage.getItem("username"));
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState(sessionStorage.getItem("userType") || null);
  const [isOpen, setIsOpen] = useState(false);
  
  useEffect(() => {
    setUserType(sessionStorage.getItem("userType"));
    setIsLoggedIn(userType !== null);
  }, [userType]);

  useImperativeHandle(ref, () => ({
    toggleMessages: () => {
      setIsOpen(prev => !prev);
    },
  }));

  const fetchUsers = async () => {
    if(sessionStorage.getItem("userType") === null)
      return;
    try {
      const response = await fetch("/api/users/get?username=" +  username);
      if (!response.ok) {
        throw new Error("Error loading users");
      }

      const currentUser = await response.json();

      if (currentUser) {
        setUnreadMessages(currentUser.unreadMessages);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMessages = async () => {
    setIsOpen((prev) => !prev);
    deleteUnreadMessages();
  }

  const deleteUnreadMessages = async () => {
    try {
      const response = await fetch("/api/users/resetUnreadMessages?username=" + username, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to reset unread messages");
      }

      setUnreadMessages(0);
    } catch (err) {
      console.error("Error resetting unread messages:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [isLoggedIn, username]);

  // Navigation
  const goToAdminDash = () => navigate("/admin");
  const goToLogin = () => navigate("/login");
  const goToRegister = () => navigate("/register");
  const goToCreateListing = () => navigate("/createListing");
  const goToUserProfile = () => navigate("/studentProfile");
  const goToLandlordProfile = () => navigate("/landlordProfile");
  const goToHome = () => navigate("/");
  // Logout function
  const handleLogout = () => {
    sessionStorage.removeItem("userType");
    sessionStorage.removeItem("authToken");
    sessionStorage.removeItem("username");
    setUserType(null);
    setIsLoggedIn(false);
    goToHome();
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container-fluid">
        {/* Logo Section */}
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img src="/logo-horizontal.png" alt="StuRent Logo" className="logo me-2" style={{ height: "40px" }} />
          <span className="logo-text fw-bold text-dark">StuRent</span>
        </a>

        {/* Toggle Button for Mobile View */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#home" onClick={goToHome}>Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#tutorials">Tutorials</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#reviews">Reviews</a>
            </li>
          </ul>

          {/* Icon Section */}
           {/* Icon Section (Admin has no icons, Student has no Plus button) */}
           {isLoggedIn && userType !== "admin" && (
            <div className="d-flex align-items-center me-3">
              <i className="bi bi-flag fs-5 mx-2"></i>
              {userType !== "student" && ( // Remove Plus Button for Students
                <i className="bi bi-plus-circle-fill fs-5 mx-2" 
                  onClick={goToCreateListing}
                  title="Create new Listing">
                </i>
              )}
              <i className="bi bi-calendar fs-5 mx-2"></i>
              <i className="bi bi-envelope-fill fs-5 mx-2"></i>
              <div className="position-relative mx-2">
                <a href="#" className="notification">
                  <i className="bi bi-chat-left-text fs-5 mx-2" onClick={handleMessages}></i>
                  {unreadMessages > 0 && <span className="badge">{unreadMessages}</span>}
                </a>
              </div>
            </div>
          )}

          {/* Icon Section for Admin*/}
           {isLoggedIn && userType === "admin" && (
            <div className="d-flex align-items-center me-3">
              <div className="position-relative mx-2">
                <a href="#" className="notification">
                  <i className="bi bi-chat-left-text fs-5 mx-2" onClick={handleMessages}></i>
                  {unreadMessages > 0 && <span className="badge">{unreadMessages}</span>}
                </a>
              </div>
            </div>
          )}


          {/* Buttons Section */}
          {/* Buttons Section - Dynamic based on userType */}
          <div className="d-flex">
          {isLoggedIn ? (
              userType === "admin" ? (
                <>
                  <button className="btn btn-primary btn-sm me-2" onClick={goToAdminDash}>Dashboard</button>
                  <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>Logout</button>
                </>
              ) : userType === "student" ? (
                <>
                  <button className="btn btn-primary btn-sm me-2" onClick={goToUserProfile}>{username}</button>
                  <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>Logout</button>
                </>
              ) : userType === "landlord" ? (
                <>
                  <button className="btn btn-primary btn-sm me-2" onClick={goToLandlordProfile}>{username}</button>
                  <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>Logout</button>
                </>
              ): null
            ) : (
              <>
                <button className="btn btn-primary btn-sm me-2" onClick={goToLogin}>Login</button>
                <button className="btn btn-outline-secondary btn-sm" onClick={goToRegister}>Register</button>
              </>
            )}
          </div>
        </div>
        {isOpen && <Chatbox loggedInUsername={username} />}
      </div>
    </nav>
  );
});

export default Header;
