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
import VoiceAssistant from './components/VoiceAssistant';
import { extractListingDetails } from './components/NLPprocessor';
import "./styles/BugFix.css"


function CreateListing() {

  const [username, setUsername] = useState(sessionStorage.getItem("username"));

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
    mediaFiles: [], // Store images/videos separately
    documentFiles: [], // Store documents separately
    isAvailable: false,
    roomSize: '',
    distance: '',
    isFurnished: false,
    address: '',
    lon: '',
    lat: '',
    username: username
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleVoiceTranscription = (transcript) => {
    const extracted = extractListingDetails(transcript); // <- NLP logic
    setFormData((prevData) => ({
      ...prevData,
      ...extracted,
      description: prevData.description + ' ' + transcript
    }));
  };
  

  const handleMediaFileChange = (e) => {
    const newFiles = Array.from(e.target.files).filter(
      (file) => file.type.startsWith("image/") || file.type.startsWith("video/")
    );
    setFormData((prevData) => ({
      ...prevData,
      mediaFiles: [...prevData.mediaFiles, ...newFiles],
    }));
  };

  const handleDocumentFileChange = (e) => {
    const newFiles = Array.from(e.target.files).filter(
      (file) =>
        file.type === "application/pdf" ||
        file.type === "application/msword" ||
        file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );
    setFormData((prevData) => ({
      ...prevData,
      documentFiles: [...prevData.documentFiles, ...newFiles],
    }));
  };

  const handleRemoveMediaFile = (index) => {
    setFormData((prevData) => ({
      ...prevData,
      mediaFiles: prevData.mediaFiles.filter((_, i) => i !== index),
    }));
  };

  const handleRemoveDocumentFile = (index) => {
    setFormData((prevData) => ({
      ...prevData,
      documentFiles: prevData.documentFiles.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetchCoordinates();
    console.log(formData);
    const formDataToSend = new FormData();

    for (const key in formData) {
      if (key !== "mediaFiles" && key !== "documentFiles") {
        formDataToSend.append(key, formData[key]);
      }
    }

    const allFiles = [...formData.mediaFiles, ...formData.documentFiles];
    allFiles.forEach((file) => {
      formDataToSend.append("files", file);
    });

    try {
      const response = await fetch("/api/listings", {
        method: "POST",
        body: formDataToSend,
      });

      if (response.ok) {
        const result = await response.json();
        console.log("Listing created successfully:", result);
        goToHome();
      } else {
        console.error("Failed to create listing:", response.statusText);
        alert("Failed to create listing. Reason: " + response.statusText);
      }
    } catch (error) {
      console.error("Error connecting to backend:", error);
      alert("An error occurred while creating the listing.");
    }
  };

  const fetchCoordinates = async () => {
    try {
      const response = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(formData.address)}`);
      const data = await response.json();
      if (data.features.length > 0) {
          const [lon, lat] = data.features[0].geometry.coordinates;
          formData.lon = lon;
          formData.lat = lat;
      }
    } catch (error) {
      console.error("Error getting address coordinates: ", error);
    }                               
  };

  return (
    <main>
      <Disclaimer />
      <Header />
      <div className="bugfix">
        <VoiceAssistant onTranscription={handleVoiceTranscription} />

        <form onSubmit={handleSubmit} className="container">
          <div className="scrollable-container">
            <div className="create-new-listing">
              <h2 className="tag-align">Create your new Listing</h2>

              <TitleSection formData={formData} handleChange={handleChange} />
              
              <MediaUploadSection
                handleFileChange={handleMediaFileChange}
                files={formData.mediaFiles}
                handleRemoveFile={handleRemoveMediaFile}
              />

              <AdditionalDetailsSection formData={formData} setFormData={setFormData} handleChange={handleChange} />

              <FactsSection formData={formData} handleChange={handleChange} />

              <DescriptionSection formData={formData} handleChange={handleChange} />

              <PriceSection formData={formData} handleChange={handleChange} />

              <DocumentUploadSection
                handleFileChange={handleDocumentFileChange}
                files={formData.documentFiles}
                handleRemoveFile={handleRemoveDocumentFile}
              />
              
              <ActionButtons />
            </div>
          </div>
        </form>
      </div>
      <Footer />
    </main>
  );
}

export default CreateListing;
