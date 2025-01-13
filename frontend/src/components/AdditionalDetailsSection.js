import React from 'react';
import "../styles/AdditionalDetailsSection.css";


function AdditionalDetailsSection({ formData, handleChange }) {
  return (
    <div className="section">
      <h2> Details</h2>
      <div className="form-group">
        <label>Availability:</label>
        <div className="availability-options">


          <label>
            <input
              type="radio"
              name="isAvailable"
              value="yes"
              checked={formData.isAvailable === 'yes'}
              onChange={handleChange}
            />
            Yes
          </label>



          <label>
            <input
              type="radio"
              name="isAvailable"
              value="no"
              checked={formData.isAvailable === 'no'}
              onChange={handleChange}
            />
            No
          </label>

        </div>
      </div>

      <div className="form-group">
        <label htmlFor="room-size">Room Size (in sq ft):</label>
        <input
          type="number"
          id="room-size"
          name="roomSize"
          value={formData.roomSize}
          onChange={handleChange}
          placeholder="e.g., 250"
        />
      </div>
      <div className="form-group">
        <label htmlFor="distance-from-university">Distance from University (km)</label>
        <input
          type="number"
          id="distance-from-university"
          name="distanceFromUniversity"
          value={formData.distanceFromUniversity}
          onChange={handleChange}
          placeholder="Enter distance from university in km"
        />
      </div>

      <div className="form-group">
        <label htmlFor="furnished">Is it furnished?</label>
        <div className="availability-options">


          <label>
            <input
              type="radio"
              name="isFurnished"
              value="yes"
              checked={formData.isFurnished === 'yes'}
              onChange={handleChange}
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="isFurnished"
              value="no"
              checked={formData.isFurnished === 'no'}
              onChange={handleChange}
            />
            No
          </label>

        </div>
      </div>
      <a href="#home" className="help-link mt-3 d-block text-right">
        Help
      </a>
    </div>

  );
}

export default AdditionalDetailsSection;

