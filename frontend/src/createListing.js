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

function CreateListing() {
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
  const handleRemoveFile = (index) => {
    setFormData((prevData) => ({
      ...prevData,
      files: prevData.files.filter((_, i) => i !== index), // Remove selected file
    }));
  };


  const handleSubmit = async (e) => {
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
        alert("Listing created successfully!");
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
      <form onSubmit={handleSubmit} className="container">
        <div className="scrollable-container">
          <div className="create-new-listing">
            <h2 class="tag-align">Create your new Listing</h2>

            {/* Title Section */}
            <TitleSection formData={formData} handleChange={handleChange} />

            {/* Media Upload Section */}
            <MediaUploadSection
              handleFileChange={handleFileChange}
              files={formData.files}
              handleRemoveFile={handleRemoveFile}
            />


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
    </main>
  );
}

export default CreateListing;















