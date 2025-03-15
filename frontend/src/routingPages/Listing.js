import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import './Listing.css';
import Footer from "../footer";
import Header from "../header";
import Disclaimer from '../components/Disclaimer';
import SearchContainer from '../components/SearchContainer';
import ProfileAndIcons from '../components/ProfileAndIcons';
import ListingCardDetail from "../components/ListingCardDetail";
import Map from "../components/Map";
import Amenities from "../components/Amenities";
import Details from "../components/Details";


function Listing() {
  const [isAdmin, setIsAdmin] = useState((sessionStorage.getItem("userType") === "admin"));
  const [isLoading, setLoading] = useState(true);
  const [listing, setListing] = useState(null);
  const [handleMessagesCallBack, setHandleMessagesCallBack] = useState(null);

  const {id} = useParams();

  useEffect(() => {
    const getListing = async () => {
      try {
        const response = await fetch('/api/listings/getListing?id=' + id);
        if (response.ok) {
          const data = await response.json();
          setListing(data);
        } else {
          console.error("Failed to get listing:", response.statusText);
        }
      } catch (error) {
        console.error("Error getting listing:", error);
      } finally {
        setLoading(false);
      }
    };

    getListing();
  }, [id]); 

  const pageRef = useRef<HTMLDivElement>(null);
  const downloadPDF = async () => {
    if (!pageRef.current) return;

    const canvas = await html2canvas(pageRef.current);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    pdf.save(listing.title + ".pdf");
  };

  const registerHandleMessages = (fn) => {
    setHandleMessagesCallBack(() => fn);
  };

  if (isLoading) return <p>Loading listing...</p>;

  return (
    <div className="Filter">
      <Disclaimer />
      <Header registerHandleMessages={registerHandleMessages}/>
      <div ref={pageRef} className="container-listing">
        <div className="left-section">
          <ProfileAndIcons listing={listing} downloadPDF={downloadPDF} handleMessagesCallBack={handleMessagesCallBack}/>
        </div>
        <div className="right-section">
          <ListingCardDetail listing={listing}/>
          <Details listing={listing}/>
          <Amenities listing={listing}/>
          <Map />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Listing;