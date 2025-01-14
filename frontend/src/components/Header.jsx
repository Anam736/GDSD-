import React from "react";
import "../styles/Header.css";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const goToAdminDash = () => {
    navigate("/admin");
  }

  const goToLogin = () => {
    navigate("/login");
  }

  const goToRegister = () => {
    navigate("/register");
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container-fluid">
        {/* Logo Section */}
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img
            src="images/logo-horizontal.png"
            alt="StuRent Logo"
            className="logo me-2"
            style={{ height: "40px" }}
          />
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
              <a className="nav-link active" aria-current="page" href="#home">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#tutorials">
                Tutorials
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#reviews">
                Reviews
              </a>
            </li>
          </ul>

          {/* Icon Section */}
          <div className="d-flex align-items-center me-3">
            <i className="bi bi-flag fs-5 mx-2" onClick={goToAdminDash}></i>
            <i class="bi bi-plus-circle-fill fs-5 mx-2"></i>
            <i className="bi bi-calendar fs-5 mx-2"></i>
            <i className="bi bi-envelope-fill fs-5 mx-2"></i>
            <i className="bi bi-chat-left-text  fs-5 mx-2"></i>
          </div>

          {/* Buttons Section */}
          <div className="d-flex">
            <button className="btn btn-primary btn-sm me-2" onClick={goToLogin}>Login</button>
            <button className="btn btn-outline-secondary btn-sm" onClick={goToRegister}>Register</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
