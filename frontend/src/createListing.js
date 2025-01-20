import React, { useState } from 'react';
import './createListing.css';
import TitleSection from './components/TitleSection';
import MediaUploadSection from './components/MediaUploadSection';
import AdditionalDetailsSection from './components/AdditionalDetailsSection';
import FactsSection from './components/FactsSection';
import DescriptionSection from './components/DescriptionSection';
import PriceSection from './components/PriceSection';
import DocumentUploadSection from './components/DocumentUploadSection';
import ActionButtons from './components/ActionButtons';
import Disclaimer from './components/Disclaimer';
import Footer from "./footer";
import Header from "./header";
import { useNavigate } from "react-router-dom";

function CreateListing() {

  const navigate = useNavigate();

  const goToHome = () => navigate("/");

  const [formData, setFormData] = useState({
    mainTitle: '',
    subTitle: '',
    buildYear: '',
    numberRooms: '',
    typeHeating: '',
    furtherFeatures: '',
    description: '',
    price: '',
    files: [],
    isAvailable: false,
    roomSize: '',
    distance: '',
    isFurnished: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files); // Convert FileList to array
    setFormData((prevData) => ({
      ...prevData,
      files: [...prevData.files, ...newFiles], // Merge with existing files
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log(formData);
    const formDataToSend = new FormData();

    // Append text fields
    for (const key in formData) {
      if (key !== "files") {
        formDataToSend.append(key, formData[key]);
      }
    }
  
    // Append files
    formData.files.forEach((file) => {
      formDataToSend.append("files", file);
    });
  
    try {
      // Send to Backend
      const response = await fetch("http://localhost:8080/api/listings", {
        method: "POST",
        body: formDataToSend,
      });
  
      if (response.ok) {
        const result = await response.json();
        console.log("Listing created successfully:", result);
        goToHome();
      } else {
        console.error("Failed to create listing:", response.statusText);
        alert("Failed to create listing. Please try again.");
      }
    } catch (error) {
      console.error("Error connecting to backend:", error);
      alert("An error occurred while creating the listing.");
    }
  };
 
  

  return (
    <main>
      <Disclaimer />
      <Header />
      <form onSubmit={handleSubmit} className="container">
        <div className="scrollable-container">
          <div className="create-new-listing">
            <h2 class="tag-align">Create your new Listing</h2>

            {/* Title Section */}
            <TitleSection formData={formData} handleChange={handleChange} />

            {/* Media Upload Section */}
            <MediaUploadSection
            handleFileChange={handleFileChange} files={formData.files}/>

            {/* Additional Listing Details */}
            <AdditionalDetailsSection formData={formData} setFormData={setFormData} handleChange={handleChange} />

            {/* Facts Section */}
            <FactsSection formData={formData} handleChange={handleChange} />

            {/* Description Section */}
            <DescriptionSection formData={formData} handleChange={handleChange} />

            {/* Price Section */}
            <PriceSection formData={formData} handleChange={handleChange} />

            {/* Document Upload Section */}
            <DocumentUploadSection
  handleFileChange={handleFileChange}
  files={formData.files}
/>
            {/* Action Buttons */}
            <ActionButtons />
          </div>
        </div>
      </form>
      <Footer />
    </main>
  );
}

export default CreateListing;















// import React, { useState } from 'react';
// import './listing.css';

// function CreateListing() {
//   const [formData, setFormData] = useState({
//     mainTitle: '',
//     subTitle: '',
//     buildYear: '',
//     numberRooms: '',
//     typeHeating: '',
//     furtherFeatures: '',
//     description: '',
//     price: '',
//     files: [],
//     isAvailable: false,              // Added availability field
//     roomSize: '',                    // Added room size field
//     distanceFromUniversity: '',      // Added distance from university field
//     isFurnished: false,
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   const handleFileChange = (e) => {
//     setFormData((prevData) => ({
//       ...prevData,
//       files: e.target.files,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData);
//   };

//   return (
//     <main>
//       <form onSubmit={handleSubmit}>  {/* Add onSubmit here */}
//       <div className="scrollable-container">
//         <div className="create-new-listing">
//           <h1>Create your new Listing</h1>

//           {/* Title Section */}
//           <div className="section">
//             <h2>Add a TITLE</h2>
            
//               <div className="form-group">
//                 <label htmlFor="main-title">Add a Main Title</label>
//                 <input
//                   type="text"
//                   id="main-title"
//                   name="mainTitle"
//                   value={formData.mainTitle}
//                   onChange={handleChange}
//                   placeholder="Enter your title"
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="sub-title">Add a Sub Title </label>
//                 <input
//                   type="text"
//                   id="sub-title"
//                   name="subTitle"
//                   value={formData.subTitle}
//                   onChange={handleChange}
//                   placeholder="Enter your sub title (optional)"
//                 />
//               </div>


//           </div>

//           {/* Media Upload Section */}
//           <div className="section">
//             <h2>Add some Pictures</h2>
//             <div className="upload-instructions">
//               <p>0 of 25 Pictures added plus 0 Videos</p>
//               <p><i>You may add up to 10 pictures and one Video</i></p>
//             </div>
//             <div className="upload-options">
//               <div className="upload-box">
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={handleFileChange}
//                   multiple
//                 />
//                 <p>Add some Pictures<br />(Or Drag and Drop)</p>
//               </div>
//               <div className="upload-box">
//                 <input
//                   type="file"
//                   accept="video/*"
//                   onChange={handleFileChange}
//                 />
//                 <p>Add a Video<br />(Or Drag and Drop)</p>
//               </div>
//             </div>
//             <a href="#" className="help-link">Help</a>
//           </div>
//           {/* New Additional Fields Section */}
//           <div className="section">
//             <h2>Additional Listing Details</h2>

//             {/* Is it available? */}
//             <div className="form-group">
//               <label htmlFor="availability">Is it available?</label>
//               <div className="availability-options">
//                 <label>
//                   <input
//                     type="radio"
//                     name="isAvailable"
//                     value="yes"
//                     checked={formData.isAvailable === 'yes'}
//                     onChange={(e) => setFormData({ ...formData, isAvailable: e.target.value })}
//                   />
//                   Yes
//                 </label>
//                 <label>
//                   <input
//                     type="radio"
//                     name="isAvailable"
//                     value="no"
//                     checked={formData.isAvailable === 'no'}
//                     onChange={(e) => setFormData({ ...formData, isAvailable: e.target.value })}
//                   />
//                   No
//                 </label>
//               </div>
//             </div>

//             {/* Room Size */}
//             <div className="form-group">
//               <label htmlFor="room-size">Size of the Room (m²)</label>
//               <input
//                 type="number"
//                 id="room-size"
//                 name="roomSize"
//                 value={formData.roomSize}
//                 onChange={handleChange}
//                 placeholder="Enter room size in m²"
//               />
//             </div>

//             {/* Distance from University */}
//             <div className="form-group">
//               <label htmlFor="distance-from-university">Distance from University (km)</label>
//               <input
//                 type="number"
//                 id="distance-from-university"
//                 name="distanceFromUniversity"
//                 value={formData.distanceFromUniversity}
//                 onChange={handleChange}
//                 placeholder="Enter distance from university in km"
//               />
//             </div>

//             {/* Is it furnished? */}
//             <div className="form-group">
//               <label htmlFor="furnished">Is it furnished?</label>
//               <div className="availability-options">
//                 <label>
//                   <input
//                     type="radio"
//                     name="isFurnished"
//                     value="yes"
//                     checked={formData.isFurnished === 'yes'}
//                     onChange={(e) => setFormData({ ...formData, isFurnished: e.target.value })}
//                   />
//                   Yes
//                 </label>
//                 <label>
//                   <input
//                     type="radio"
//                     name="isFurnished"
//                     value="no"
//                     checked={formData.isFurnished === 'no'}
//                     onChange={(e) => setFormData({ ...formData, isFurnished: e.target.value })}
//                   />
//                   No
//                 </label>
//               </div>
//             </div>
//           </div>

//           {/* Facts Section */}
//           <div className="section">
//             <h2>Add some Facts about your Listing</h2>
//             <form>
//               <div className="form-group">
//                 <label htmlFor="build-year">Build Year</label>
//                 <input
//                   type="text"
//                   id="build-year"
//                   name="buildYear"
//                   value={formData.buildYear}
//                   onChange={handleChange}
//                   placeholder=""
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="number-rooms">Number of Rooms</label>
//                 <input
//                   type="text"
//                   id="number-rooms"
//                   name="numberRooms"
//                   value={formData.numberRooms}
//                   onChange={handleChange}
//                   placeholder=""
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="type-heating">Type of Heating</label>
//                 <input
//                   type="text"
//                   id="type-heating"
//                   name="typeHeating"
//                   value={formData.typeHeating}
//                   onChange={handleChange}
//                   placeholder=""
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="further-features">Further Features</label>
//                 <input
//                   type="text"
//                   id="further-features"
//                   name="furtherFeatures"
//                   value={formData.furtherFeatures}
//                   onChange={handleChange}
//                   placeholder=""
//                 />
//               </div>
//               <button className="add-details-button" type="button">+ Add further details</button>
//             </form>
//             <a href="#" className="help-link">Help</a>
//           </div>

//           {/* Description Section */}
//           <div className="section">
//             <h2>Description</h2>
//             <div className="description-box">
//               <label htmlFor="description">Add a detailed description of your Listing</label>
//               <p>Word 0/10000</p>
//               <textarea
//                 id="description"
//                 name="description"
//                 value={formData.description}
//                 onChange={handleChange}
//                 rows="8"
//                 placeholder="Your Description is here"
//               />
//               <div className="details-info">
//                 <span><i className="info-icon">i</i>Details</span>
//               </div>
//             </div>
//             <a href="#" className="help-link">Help</a>
//           </div>

//           {/* Price Section */}
//           <div className="section">
//             <h2>Price</h2>
//             <p>Enter your wished price for one month of Rent. You may look up other possible prices in your region.</p>
//             <div className="price-input-section">
//               <div className="price-map">
//                 <div className="price-marker">300€ per month</div>
//                 <div className="price-marker">550€ per month</div>
//                 <div className="price-marker">200€ per month</div>
//               </div>
//               <div className="price-input">
//                 <input
//                   type="text"
//                   id="price"
//                   name="price"
//                   value={formData.price}
//                   onChange={handleChange}
//                   placeholder="Enter your Price"
//                 />
//                 <span className="currency-symbol">$</span>
//               </div>
//             </div>
//             <a href="#" className="help-link">Help</a>
//           </div>

       
//           {/* Document Upload Section */}
//           <div className="section">
//             <h2>Document Upload</h2>
//             <p>Please upload official documents that show the official ownership of the object.</p>
//             <div className="upload-box">
//               <div className="upload-icon">
//                 <span>&uarr;</span>
//               </div>
//               <p>Drag and drop or</p>

//               {/* Add file input here */}
//               <input
//                 type="file"
//                 accept=".jpg, .png, .pdf, .docx"
//                 onChange={handleFileChange}
//                 style={{ display: 'none' }} // Hide the default input
//                 id="document-upload"
//               />
//               <button
//                 type="button"
//                 className="upload-button"
//                 onClick={() => document.getElementById('document-upload').click()} // Trigger file selection on button click
//               >
//                 Choose a file
//               </button>

//               <p className="file-types">*Only JPG, PNG, PDF, DOCX supported</p>
//             </div>

//             <a href="#" className="help-link">Help</a>
//           </div>


//           {/* Action Buttons Section */}
//           <div className="action-buttons">
//             <button type="button" className="back-button">Back</button>
//             <div className="right-buttons">
//               <button type="button" className="save-button">Save</button>
//               <button type="submit" className="publish-button">Publish</button>
//             </div>
//           </div>
//         </div>
//       </div>
//       </form>
//     </main>
//   );
// }

// export default CreateListing;
