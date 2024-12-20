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
    <div className="App">
      <Chatbox />;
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

        {/* <Header/> */}
        <Footer/>
    </div>
  );
}

export default App;
