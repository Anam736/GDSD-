import React from 'react';
import "../styles/FactsSection.css";



function FactsSection({ formData, handleChange }) {
  return (
    <div className="section">
      <h2>Additional Details</h2>
      <div className="form-group">
        <label htmlFor="build-year">Build Year:</label>
        <input
          type="number"
          id="build-year"
          name="buildYear"
          value={formData.buildYear}
          onChange={handleChange}
          placeholder="e.g., 1990"
        />
      </div>
      <div className="form-group">
        <label htmlFor="num-rooms">Number of Rooms:</label>
        <input
          type="number"
          id="num-rooms"
          name="numberRooms"
          value={formData.numberRooms}
          onChange={handleChange}
          placeholder="e.g., 3"
        />
      </div>
      <div className="form-group">
        <label htmlFor="type-heating">Type of Heating:</label>
        <input
          type="text"
          id="type-heating"
          name="typeHeating"
          value={formData.typeHeating}
          onChange={handleChange}
          placeholder="e.g., Central Heating"
        />
      </div>
      <button className="add-details-button" type="button">+ Add further details</button>
     
    </div>
    
  );
}

export default FactsSection;

