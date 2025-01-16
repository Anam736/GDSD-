import React from "react";
import "../styles/MediaUploadSection.css";
import "bootstrap/dist/css/bootstrap.min.css";


function MediaUploadSection({ handleFileChange ,files}) {
  const imageCount = files.filter((file) => file.type.startsWith("image/")).length;
  const videoCount = files.filter((file) => file.type.startsWith("video/")).length;

  return (
    <div className="section">
      <h2 className="section-title">Add some Pictures</h2>
      <div className="upload-status text-start mb-1">
      <p>{imageCount} of 25 Pictures added plus {videoCount} Videos</p>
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
       {/* Display Selected File Names */}
       {files.length > 0 && (
        <div className="selected-files">
          <div class="heading">Selected Files:</div>
          <ul>
            {files.map((file, index) => (
              <li key={index}>{file.name}</li>
            ))}
          </ul>
        </div>
      )}
      <a href="#home" className="help-link mt-3 d-block text-right">
        Help
      </a>
    </div>
  );
}

export default MediaUploadSection;
