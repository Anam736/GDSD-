import "./App.css";
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Footer from "./footer";
import Dashboard from "./Dashboard/Dashboard";
import AdminListings from "./Dashboard/Listings/AdminListings";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./header";
function App() {
  return (
    <Router>
      <div className="App">

        <Header/>
      
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/listings" element={<AdminListings />} />
          <Route path="/students" element={<div>Students Page</div>} />
          <Route path="/landlords" element={<div>Landlords Page</div>} />
          <Route path="/dashboard" element={<Dashboard />} /> {/* This is your Dashboard route */}
        </Routes>

        <Footer/>

      </div>

    </Router>
    
  );
}

export default App;
