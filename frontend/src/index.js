import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './routingPages/Home';
import Filter from './routingPages/Filter';
import Listing from './routingPages/Listing';
import Favorite from './routingPages/Favorite.js';
import reportWebVitals from './reportWebVitals';
import Dashboard from './Dashboard/Dashboard.js';
import AdminReport from './Reports/AdminReport.js';
import UserReport from './Reports/UserReport.js';
import AdminListings from './Dashboard/Listings/AdminListings.js';
import Students from './Dashboard/Students/Students.js';
import Landlords from './Dashboard/Landlords/Landlords.js';
import View from './Dashboard/Students/View.js';
import ViewL from './Dashboard/Landlords/ViewL.js';
import Login from './Login.js';
import Register from './Register.js';
import CreateListing from './createListing.js';
import LandlordProfile from './landlord_form/LandlordProfile.js';
import Calendar from './routingPages/Calendar';
import StudentProfile from './student_form/StudentProfile.js';
import LandlordForm from './profile_form_landlord/LandlordForm.js';
import ProfileForm from './profile_form/profile_form.js';
import Review from './components/Review.js';
import MapSearch from './MapBasedSearch/mapSearch.js';
import WebRTCComponent from './webrtc/Webrtc';
import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap-icons/font/bootstrap-icons.css";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/filter" element={<Filter />} />
        <Route path="/listing/:id" element={<Listing />} />
        <Route path="/admin" element={< Dashboard/>} />
        <Route path="/adminListings" element={< AdminListings/>} />
        <Route path="/Students" element={<Students />} />
        <Route path="/Landlords" element={<Landlords />} />
        <Route path="/View/:username" element={<View />} />
        <Route path="/ViewL/:username" element={<ViewL />} />
        <Route path="/AdminReport" element={<AdminReport />} />
        <Route path="/UserReport" element={<UserReport />} />
        <Route path="/login" element={< Login/>} />
        <Route path="/register" element={< Register/>} />
        <Route path='/calendar' element={<Calendar/>} />
        <Route path="/createListing" element={< CreateListing/>} />
        <Route path="/landlordProfile" element={< LandlordProfile/>} />
        <Route path="/studentProfile" element={< StudentProfile/>} />
        <Route path="/landlordForm" element={< LandlordForm/>} />
        <Route path="/studentForm" element={< ProfileForm/>} />
        <Route path="/Review" element={<Review />} />
        <Route path="/favoriteListings" element={<Favorite/>} />
        <Route path="/mapSearch" element={< MapSearch/>} />
        <Route path="/webrtc" element={<WebRTCComponent />} />
       </Routes>
    </Router>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
