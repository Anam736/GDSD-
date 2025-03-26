import "./App.css";
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Footer from "./footer";
import Dashboard from "./Dashboard/Dashboard";
import AdminListings from "./Dashboard/Listings/AdminListings";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WebRTCComponent from './webrtc/Webrtc';
import Header from "./header";
// Add missing imports
import Chatbox from "./chatbox/chatbox";
import ProfileForm from "./components/ProfileForm"; // Adjust path if needed
import logo from "./logo.svg"; // Adjust path if needed

// Create a new App component that wraps everything in Router
const AppWithRouter = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/webrtc" element={<WebRTCComponent />} />
          <Route path="/admin/listings" element={<AdminListings />} />
        </Routes>
      </div>
    </Router>
  );
};

function App() {
  return (
    <div className="App">
      <Chatbox />;
      <ProfileForm />;
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
      <Router>
        <Routes>
          <Route path="/webrtc" element={<WebRTCComponent />} />
        </Routes>
      </Router>
    </div>
  );
}

export { AppWithRouter };
export default App;
