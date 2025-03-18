import React, { useState } from "react";
import "../styles/MediaUploadSection.css";
import "bootstrap/dist/css/bootstrap.min.css";

function MediaUploadSection({ handleFileChange, files, handleRemoveFile }) {
  const [previewSrc, setPreviewSrc] = useState(null);
  const [previewType, setPreviewType] = useState(null);

  const handleMediaFileChange = (e) => {
    const newFiles = Array.from(e.target.files).filter(
      (file) => (file.type.startsWith("image/") || file.type.startsWith("video/")) && file.size <= 50*1024*1024
    );
    if(newFiles.length < e.target.files.length) {
      alert("Some files were to large and could not be added.");
      return;
    }
    handleFileChange({ target: { files: newFiles } });
  };

  const imageFiles = files.filter((file) => file.type.startsWith("image/"));
  const videoFiles = files.filter((file) => file.type.startsWith("video/"));

  const handlePreview = (file) => {
    setPreviewSrc(URL.createObjectURL(file));
    setPreviewType(file.type.startsWith("video/") ? "video" : "image");
  };

  const closePreview = () => {
    setPreviewSrc(null);
    setPreviewType(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files).filter(
      (file) => file.type.startsWith("image/") || file.type.startsWith("video/")
    );
    handleFileChange({ target: { files: droppedFiles } });
  };

  return (
    <div className="section" onDragOver={handleDragOver} onDrop={handleDrop}>
      <h2 className="section-title">Add some Pictures</h2>
      <div className="upload-status text-start mb-1">
        <p>{imageFiles.length} of 25 Pictures added plus {videoFiles.length} Videos</p>
        <p className="instruction-text">
          <i>You may add up to 25 pictures and one Video</i>
        </p>
      </div>
      <div className="row">
        <div className="col-md-8">
          <div className="upload-box text-center">
            <i className="bi bi-image icon-60"></i>
            <input
              type="file"
              accept="image/*"
              className="d-none"
              id="image-upload"
              onChange={handleMediaFileChange}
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

        <div className="col-md-4">
          <div className="upload-box text-center">
            <i className="bi bi-image icon-60"></i>
            <input
              type="file"
              accept="video/*"
              className="d-none"
              id="video-upload"
              onChange={handleMediaFileChange}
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
      {files.length > 0 && (
        <div className="selected-files">
          <div className="heading">Selected Files:</div>
          <div className="preview-container">
            {imageFiles.map((file, index) => (
              <div key={index} className="preview-item">
                <span className="remove-btn" onClick={() => handleRemoveFile(index)}>&times;</span>
                <img src={URL.createObjectURL(file)} alt="preview" className="preview-image" onClick={() => handlePreview(file)} />
              </div>
            ))}
            {videoFiles.map((file, index) => (
              <div key={index + imageFiles.length} className="preview-item">
                <span className="remove-btn" onClick={() => handleRemoveFile(index + imageFiles.length)}>&times;</span>
                <video className="preview-video" onClick={() => handlePreview(file)}>
                  <source src={URL.createObjectURL(file)} type={file.type} />
                  Your browser does not support the video tag.
                </video>
              </div>
            ))}
          </div>
        </div>
      )}
      {previewSrc && (
        <div className="preview-modal" onClick={closePreview}>
          <span className="close-btn">&times; Close</span>
          {previewType === "image" ? (
            <img src={previewSrc} alt="Preview" className="fullscreen-preview" style={{ maxWidth: '90%', maxHeight: '90%', display: 'block', margin: 'auto' }} />
          ) : (
            <video controls autoPlay className="fullscreen-preview" style={{ maxWidth: '90%', maxHeight: '90%', display: 'block', margin: 'auto' }}>
              <source src={previewSrc} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}
        </div>
      )}
      <a href="#home" className="help-link d-block text-right">Help</a>
    </div>
  );
}

export default MediaUploadSection;





















// import React, { useState } from "react";
// import "../styles/MediaUploadSection.css";
// import "bootstrap/dist/css/bootstrap.min.css";

// function MediaUploadSection({ handleFileChange, files, handleRemoveFile }) {
//   const [previewSrc, setPreviewSrc] = useState(null);
//   const [previewType, setPreviewType] = useState(null);

//   const imageFiles = files.filter((file) => file.type.startsWith("image/"));
//   const videoFiles = files.filter((file) => file.type.startsWith("video/"));

//   const handlePreview = (file) => {
//     setPreviewSrc(URL.createObjectURL(file));
//     setPreviewType(file.type.startsWith("video/") ? "video" : "image");
//   };

//   const closePreview = () => {
//     setPreviewSrc(null);
//     setPreviewType(null);
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     const droppedFiles = Array.from(e.dataTransfer.files);
//     handleFileChange({ target: { files: droppedFiles } });
//   };

//   return (
//     <div className="section" onDragOver={handleDragOver} onDrop={handleDrop}>
//       <h2 className="section-title">Add some Pictures</h2>
//       <div className="upload-status text-start mb-1">
//         <p>{imageFiles.length} of 25 Pictures added plus {videoFiles.length} Videos</p>
//         <p className="instruction-text">
//           <i>You may add up to 25 pictures and one Video</i>
//         </p>
//       </div>
//       <div className="row">
//         {/* Pictures Upload */}
//         <div className="col-md-8">
//           <div className="upload-box text-center">
//             <i className="bi bi-image icon-60"></i>
//             <input
//               type="file"
//               accept="image/*"
//               className="d-none"
//               id="image-upload"
//               onChange={handleFileChange}
//               multiple
//             />
//             <label htmlFor="image-upload" className="upload-label">
//               <div>
//                 <p>Add some Pictures</p>
//                 <p>(Or Drag and Drop)</p>
//               </div>
//             </label>
//           </div>
//         </div>

//         {/* Videos Upload */}
//         <div className="col-md-4">
//           <div className="upload-box text-center">
//             <i className="bi bi-image icon-60"></i>
//             <input
//               type="file"
//               accept="video/*"
//               className="d-none"
//               id="video-upload"
//               onChange={handleFileChange}
//             />
//             <label htmlFor="video-upload" className="upload-label">
//               <div>
//                 <p>Add a Video</p>
//                 <p>(Or Drag and Drop)</p>
//               </div>
//             </label>
//           </div>
//         </div>
//       </div>
      
//       {/* Display Selected Image and Video Previews */}
//       {files.length > 0 && (
//         <div className="selected-files">
//           <div className="heading">Selected Files:</div>
//           <div className="preview-container">
//             {imageFiles.map((file, index) => (
//               <div key={index} className="preview-item">
//                 <span className="remove-btn" onClick={() => handleRemoveFile(index)}>&times;</span>
//                 <img src={URL.createObjectURL(file)} alt="preview" className="preview-image" onClick={() => handlePreview(file)} />
//               </div>
//             ))}
//             {videoFiles.map((file, index) => (
//               <div key={index + imageFiles.length} className="preview-item">
//                 <span className="remove-btn" onClick={() => handleRemoveFile(index + imageFiles.length)}>&times;</span>
//                 <video className="preview-video" onClick={() => handlePreview(file)}>
//                   <source src={URL.createObjectURL(file)} type={file.type} />
//                   Your browser does not support the video tag.
//                 </video>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Fullscreen Preview Modal */}
//       {previewSrc && (
//         <div className="preview-modal" onClick={closePreview}>
//           <span className="close-btn">&times; Close</span>
//           {previewType === "image" ? (
//             <img src={previewSrc} alt="Preview" className="fullscreen-preview" style={{ maxWidth: '90%', maxHeight: '90%', display: 'block', margin: 'auto' }} />
//           ) : (
//             <video controls autoPlay className="fullscreen-preview" style={{ maxWidth: '90%', maxHeight: '90%', display: 'block', margin: 'auto' }}>
//               <source src={previewSrc} type="video/mp4" />
//               Your browser does not support the video tag.
//             </video>
//           )}
//         </div>
//       )}
//       <a href="#home" className="help-link mt-3 d-block text-right">
//         Help
//       </a>
//     </div>
//   );
// }

// export default MediaUploadSection;
















