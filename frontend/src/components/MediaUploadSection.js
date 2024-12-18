import React from "react";
import "../styles/MediaUploadSection.css";
import "bootstrap/dist/css/bootstrap.min.css";


function MediaUploadSection({ handleFileChange }) {
  return (
    <div className="section">
      <h2 className="section-title">Add some Pictures</h2>
      <div className="upload-status text-start mb-1">
        <p className="status-text">
          0 of 25 Pictures added plus 0 Videos
        </p>
        <p className="instruction-text">
          <i>You may add up to 25 pictures and one Video</i>
        </p>
      </div>
      <div className="row">
        {/* Pictures Upload */}
        <div className="col-md-8">
          <div className="upload-box text-center">
          <i class="bi bi-image icon-60"></i>
            <input
              type="file"
              accept="image/*"
              className="d-none"
              id="image-upload"
              onChange={handleFileChange}
              multiple
            />
            <label htmlFor="image-upload" className="upload-label">
              <div>
                <p>Add some Pictures</p>
                <p>(Or Drag and Drop)</p>
              </div>
            </label>
          </div>
        </div>

        {/* Videos Upload */}
        <div className="col-md-4">
          <div className="upload-box text-center">
          <i class="bi bi-image icon-60"></i>
            <input
              type="file"
              accept="video/*"
              className="d-none"
              id="video-upload"
              onChange={handleFileChange}
            />
            <label htmlFor="video-upload" className="upload-label">
              <div>
                <p>Add a Video</p>
                <p>(Or Drag and Drop)</p>
              </div>
            </label>
          </div>
        </div>
      </div>
      <a href="#home" className="help-link mt-3 d-block text-right">
        Help
      </a>
    </div>
  );
}

export default MediaUploadSection;
