import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import './Listing.css';
import Footer from "../footer";
import Header from "../header";
import Disclaimer from '../components/Disclaimer';
import ProfileAndIcons from '../components/ProfileAndIcons';
import ListingCardDetail from "../components/ListingCardDetail";
import Map from "../components/Map";
import Amenities from "../components/Amenities";
import Details from "../components/Details";
import RecommendationCard from "../components/RecommendationCard";

function Listing() {
  const [isLoading, setLoading] = useState(true);
  const [listing, setListing] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortCriteria, setSortCriteria] = useState('price');
  const currentUsername = useState(sessionStorage.getItem("username"));
  const [handleMessagesCallBack, setHandleMessagesCallBack] = useState(null);
  const itemsPerPage = 3;
  const { id } = useParams();

  useEffect(() => {
    const getListing = async () => {
      try {
        const response = await fetch(`/api/listings/getListing?id=${id}`);
        if (response.ok) {
          const data = await response.json();
          setListing(data);
          fetchRecommendations(data);
        }
      } catch (error) {
        console.error("Error getting listing:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchRecommendations = async (listing) => {
      try {
        const response = await fetch(`/api/recommendations?username=${currentUsername[0]}&currentListingId=${listing.listingID}`);
        if (response.ok) {
          const data = await response.json();
          setRecommendations(data);
        }
      } catch (error) {
        console.error("Error fetching recommendations:", error);
      }
    };

    getListing();
  }, [id]);

  const headerRef = useRef(null);

  const handleFeedbackChange = (listingID, feedbackType) => {
    setRecommendations((prevRecommendations) => {
      return prevRecommendations.map((rec) =>
        rec.listingID === listingID
          ? { ...rec, userFeedback: feedbackType }
          : rec
      );
    });
  };

  const pageRef = useRef(null);

  const downloadPDF = async () => {
    if (!pageRef.current) return;

    const canvas = await html2canvas(pageRef.current, { useCORS: true });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    pdf.save(listing.title + ".pdf");
  };

  const currentRecommendations = recommendations
    .filter((rec) => {
      return true})
    .sort((a, b) => {
      if (sortCriteria === 'price') {
        return a.price - b.price;
      } else if (sortCriteria === 'similarity') {
        return b.similarityScore - a.similarityScore;
      } else if (sortCriteria === 'distance') {
        return a.distance - b.distance;
      }
      return 0;
    })
    .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const next = () => {
    if (currentPage * itemsPerPage < recommendations.length) {
      setCurrentPage(currentPage + 1);
    }
  };

  const previous = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (isLoading) return <p>Loading listing...</p>;

  return (
    <div ref={pageRef} className="Filter">
      <Disclaimer />
      <Header ref={headerRef}/>
      <div className="container-listing">
        <div className="left-section">
          <ProfileAndIcons listing={listing} downloadPDF={downloadPDF} headerRef={headerRef}/>
        </div>
        <div className="right-section">
          <ListingCardDetail listing={listing} />
          <Details listing={listing} />
          <Amenities listing={listing} />
          <Map listing={listing} />
          <div className="recommendations-section">
            <h3>Similar Listings</h3>
            <div className="filters">
              <select onChange={(e) => setSortCriteria(e.target.value)}>
                <option value="price">Sort by cheapest</option>
                <option value="distance">Sort by distance</option>
                <option value="similarity">Sort by similarity overall</option>
              </select>
            </div>
            <div className="recommendations-list">
              {currentRecommendations.length > 0 ? (
                currentRecommendations.map((recommendation) => (
                  <RecommendationCard
                    key={recommendation.listingID}
                    recommendation={recommendation}
                    recommendations={recommendations}
                    username={currentUsername[0]} 
                    currentListingPrice={listing.price}
                    currentListingFurnished={listing.furnished}
                    sortCriteria={sortCriteria}
                    onFeedbackChange={handleFeedbackChange}
                  />
                ))
              ) : (
                <p>No recommendations found based on your criteria.</p>
              )}
            </div>

            <div className="pagination-buttons">
              <button onClick={previous} disabled={currentPage === 1}>
                Prev
              </button>
              <button
                onClick={next}
                disabled={currentPage * itemsPerPage >= recommendations.length}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Listing;
