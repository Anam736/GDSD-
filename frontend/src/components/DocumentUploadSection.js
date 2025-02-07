


import React, { useState } from "react";
import "../styles/DocumentUploadSection.css";

function DocumentUploadSection({ handleFileChange, files, handleRemoveFile }) {
  const [previewSrc, setPreviewSrc] = useState(null);
  const [previewType, setPreviewType] = useState(null);

  const handleDocumentFileChange = (e) => {
    const newFiles = Array.from(e.target.files).filter(
      (file) =>
        file.type === "application/pdf" ||
        file.type === "application/msword" ||
        file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );
    handleFileChange({ target: { files: newFiles } });
  };

  const handlePreview = (file) => {
    const fileUrl = URL.createObjectURL(file);
    setPreviewSrc(fileUrl);
    setPreviewType(file.type === "application/pdf" ? "pdf" : "docx");
  };

  const closePreview = () => {
    setPreviewSrc(null);
    setPreviewType(null);
  };

  return (
    <div className="section document-upload-section">
      <h2 className="section-title">Upload Documents</h2>

      <label htmlFor="document-upload" className="upload-label">
        <div className="upload-box">
          <input
            type="file"
            id="document-upload"
            accept=".pdf, .docx"
            style={{ display: "none" }}
            onChange={handleDocumentFileChange}
            multiple
          />

          <div className="upload-icon">
            <i className="bi bi-upload"></i>
          </div>
          <p>Choose Files</p>
          <p>(Or Drag and Drop)</p>
        </div>
      </label>

      <p className="file-types">Allowed file types: .pdf, .docx</p>

      {files.length > 0 && (
        <div className="selected-files">
          <div className="heading">Selected Files:</div>
          <div className="preview-container">
            {files.map((file, index) => (
              <div key={index} className="preview-item">
                <span className="remove-btn" onClick={() => handleRemoveFile(index)}>&times;</span>
                <div className="file-preview" onClick={() => handlePreview(file)}>
                  <i className="bi bi-file-earmark-text"></i>
                  <p>{file.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {previewSrc && (
        <div className="preview-modal" onClick={closePreview}>
          <span className="close-btn">&times; Close</span>
          {previewType === "pdf" ? (
            <iframe
              src={previewSrc}
              className="fullscreen-preview"
              title="PDF Preview"
              style={{ width: "90%", height: "90%", display: "block", margin: "auto" }}
            ></iframe>
          ) : (
            <p className="fullscreen-preview">Document preview is not available. Download to view.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default DocumentUploadSection;


// import React, { useState } from "react";
// import "../styles/DocumentUploadSection.css";

// function DocumentUploadSection({ handleFileChange, files, handleRemoveFile }) {
//   const [previewSrc, setPreviewSrc] = useState(null);
//   const [previewType, setPreviewType] = useState(null);

//   const handlePreview = (file) => {
//     const fileUrl = URL.createObjectURL(file);
//     setPreviewSrc(fileUrl);
//     setPreviewType(file.type === "application/pdf" ? "pdf" : "docx");
//   };

//   const closePreview = () => {
//     setPreviewSrc(null);
//     setPreviewType(null);
//   };

//   return (
//     <div className="section document-upload-section">
//       <h2 className="section-title">Upload Documents</h2>

//       {/* Upload Box */}
//       <label htmlFor="document-upload" className="upload-label">
//         <div className="upload-box">
//           <input
//             type="file"
//             id="document-upload"
//             accept=".pdf, .docx"
//             style={{ display: "none" }}
//             onChange={handleFileChange}
//             multiple
//           />

//           <div className="upload-icon">
//             <i className="bi bi-upload"></i>
//           </div>
//           <p>Choose Files</p>
//           <p>(Or Drag and Drop)</p>
//         </div>
//       </label>

//       {/* Allowed File Types */}
//       <p className="file-types">Allowed file types: .pdf, .docx</p>

//       {/* Display Selected Files */}
//       {files.length > 0 && (
//         <div className="selected-files">
//           <div className="heading">Selected Files:</div>
//           <div className="preview-container">
//             {files.map((file, index) => (
//               <div key={index} className="preview-item">
//                 <span className="remove-btn" onClick={() => handleRemoveFile(index)}>&times;</span>
//                 <div className="file-preview" onClick={() => handlePreview(file)}>
//                   <i className="bi bi-file-earmark-text"></i>
//                   <p>{file.name}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Fullscreen Preview Modal */}
//       {previewSrc && (
//         <div className="preview-modal" onClick={closePreview}>
//           <span className="close-btn">&times; Close</span>
//           {previewType === "pdf" ? (
//             <iframe src={previewSrc} className="fullscreen-preview" title="PDF Preview" style={{ width: "90%", height: "90%", display: "block", margin: "auto" }}></iframe>
//           ) : (
//             <p className="fullscreen-preview">Document preview is not available. Download to view.</p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default DocumentUploadSection;