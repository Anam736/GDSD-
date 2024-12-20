import React from "react";
import "../styles/DocumentUploadSection.css";

function DocumentUploadSection({ selectedFile, handleFileChange }) {
  const triggerFileInput = () => {
    document.getElementById("document-upload").click();
  };

  return (
    <div className="section document-upload-section">
      <h2 className="section-title">Upload Documents</h2>

      {/* Upload Box */}
      <div className="upload-box">
        {/* File Input Hidden */}
        <input
          type="file"
          id="document-upload"
          accept=".pdf, .docx"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        {/* Upload Icon */}
        <div className="upload-icon"><i class="bi bi-upload"></i></div>

        {/* Upload Button */}
        <button className="upload-button" type="button" onClick={triggerFileInput}>
          Choose a File
        </button>

        {/* Allowed File Types */}
        <p className="file-types">Allowed file types: .pdf, .docx</p>

        {/* Display Selected File */}
        {selectedFile && (
          <div className="selected-file">
            <p>Selected file: {selectedFile}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default DocumentUploadSection;
