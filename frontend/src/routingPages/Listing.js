import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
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
  const [isAdmin, setIsAdmin] = useState((sessionStorage.getItem("userType") === "admin"));
  const [isLoading, setLoading] = useState(true);
  const [listing, setListing] = useState(null);
  const [recommendations, setRecommendations] = useState([]); 
  const [currentPage, setCurrentPage] = useState(1); 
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
        const response = await fetch(`/api/recommendations?currentListingId=${listing.listingID}`);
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

  const currentRecommendations = recommendations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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
    <div className="Filter">
      <Disclaimer />
      <Header />
      <div className="container-listing">
        <div className="left-section">
          <ProfileAndIcons />
        </div>
        <div className="right-section">
          <ListingCardDetail listing={listing} />
          <Details listing={listing} />
          <Amenities listing={listing} />
          <Map />
          <div className="recommendations-section">
            <h3>Similar Listings</h3>
            <div className="recommendations-list">
              {currentRecommendations.length > 0 ? (
                currentRecommendations.map((recommendation) => <RecommendationCard key={recommendation.listingID} recommendation={recommendation} />)
              ) : (
                <p>We found no recommendations for you.</p>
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
