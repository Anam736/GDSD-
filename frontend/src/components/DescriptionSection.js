import React from 'react';
import "../styles/DescriptionSection.css";



function DescriptionSection({ formData, handleChange }) {
  return (
    <div className="section description-box">
      <h2>Description</h2>
      <label htmlFor="description">Add a deatiled Description of your lisitng</label>
      <textarea
        id="description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        rows="5"
        placeholder="Add details about the property..."
      ></textarea>
       <a href="#home" className="help-link mt-3 d-block text-right">
        Help
      </a>
    </div>
  );
}

export default DescriptionSection;

