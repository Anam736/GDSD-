import React from "react";
import "../styles/TitleSection.css";
<link
      href="https://maxcdn.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css"
      rel="stylesheet"
/>

function TitleSection({ formData, handleChange }) {
  return (
    <div className="section">
      <h2 className="section-title">Add a TITLE</h2>
      <div className="form-group">
        <label htmlFor="main-title">Add a Main Title</label>
        <input
          type="text"
          id="main-title"
          name="mainTitle"
          className="form-control"
          value={formData.mainTitle}
          onChange={handleChange}
          placeholder="Enter your title"
        />
      </div>
      <div className="form-group">
        <label htmlFor="sub-title">Add a Sub Title</label>
        <input
          type="text"
          id="sub-title"
          name="subTitle"
          className="form-control"
          value={formData.subTitle}
          onChange={handleChange}
          placeholder="Enter your sub title (optional)"
        />
      </div>
      <div className="form-group">
        <label htmlFor="address">Add an address - Format: Street Housenumber, PLZ City</label>
        <input
          type="text"
          id="address"
          name="address"
          className="form-control"
          value={formData.address}
          onChange={handleChange}
          placeholder="Enter your sub title (optional)"
        />
      </div>
      <a href="#home" className="help-link mt-3 d-block text-right">
        Help
      </a>
    </div>
  );
}

export default TitleSection;
