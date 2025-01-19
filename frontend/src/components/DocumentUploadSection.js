import React from "react";
import "../styles/DocumentUploadSection.css";

function DocumentUploadSection({ handleFileChange, files }) {
  return (
    <div className="section document-upload-section">
      <h2 className="section-title">Upload Documents</h2>

      {/* Upload Box */}
      <label htmlFor="document-upload" className="upload-label">
        <div className="upload-box">
          {/* File Input Hidden */}
          <input
            type="file"
            id="document-upload"
            accept=".pdf, .docx"
            style={{ display: "none" }}
            onChange={handleFileChange}
            multiple
          />

          {/* Upload Icon and Text */}
          <div className="upload-icon">
            <i className="bi bi-upload"></i>
          </div>
          <p>Choose Files</p>
          <p>(Or Drag and Drop)</p>
        </div>
      </label>

      {/* Allowed File Types */}
      <p className="file-types">Allowed file types: .pdf, .docx</p>

      {/* Display Selected Files */}
      {files.length > 0 && (
        <div className="selected-files ">
          <div class="heading">Selected Files:</div>
          <ul>
            {files.map((file, index) => (
              <li key={index}>{file.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default DocumentUploadSection;
