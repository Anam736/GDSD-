import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AdminListings.css";
import Footer from "../../footer";
import Header from "../../header";
import Disclaimer from '../../components/Disclaimer';
import { useNavigate } from "react-router-dom";
import "../../styles/BugFix.css";

const inappropriateWords = [
  "scam", "fraud", "fake", "illegal", "violence", "drugs", "weapon", 
  "spam", "hacked", "theft", "offensive", "adult", "hate", "racism"
];

const AdminListings = () => {

  const navigate = useNavigate();

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const goToAdminListings = () => {
    navigate("/adminListings");
  };

  const goToListing = (id) => {
    navigate("/listing/" + id);
  };

  const goToStudents = () => {
    navigate("/Students");
  };

  const goToLandlords = () => {
    navigate("/Landlords");
  };
  

  // Fetch pending listings
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch("/api/listings/pending");
        if (!response.ok) throw new Error("Failed to fetch listings");
        let data = await response.json();
  
        // Check for inappropriate words
        const updatedListings = data.map((listing) => {
          const textData = listing.description.toLowerCase();
          const containsBadWords = inappropriateWords.some((word) =>
            textData.includes(word)
          );
  
          listing.autoStatus = containsBadWords ? "Needs Review" : "Approved";
          return listing;
        });
  
        setListings(updatedListings);
      } catch (error) {
        console.error("Error fetching listings:", error);
      } finally {
        setLoading(false);
      }
    };
  
    fetchListings();
  }, []);
  
  const handleAction = async (id, action) => {
    const endpoint =
      action === "approved"
        ? "/api/listings/approve?listingID=" + id
        : "/api/listings/reject?listingID=" + id;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) throw new Error(`Failed to ${action} listing`);
      setListings((prevListings) =>
        prevListings.filter((listing) => listing.listingID !== id)
      );
    } catch (error) {
      console.error(`Error while trying to ${action} listing:`, error);
    }
  };
  
  if (loading) {
    return <div className="text-center my-5">Loading listings...</div>;
  }

  return (
    <div>
      <Disclaimer />
      <Header />
      <div className="bugfix">
        <div className="container my-4">
          <div className="d-flex justify-content-between mb-3">
            <div className="nav nav-tabs">
              <div className="tabs">
                <button className="tab" onClick={goToStudents}>Students</button>
                <button className="tab" onClick={goToLandlords}>Landlords</button>
                <button className="tab" onClick={goToAdminListings}>Listings</button>
              </div>
            </div>
          </div>

          <div className="input-group mb-4">
            <input
              type="text"
              className="form-control m-0"
              placeholder="Search Entry..."
            />
            <button className="btn btn-secondary">Search</button>
          </div>

          <div className="row">
            {listings.length === 0 ? (
              <div className="text-center">No pending listings found.</div>
            ) : (
              listings.map((listing) => (
                <div key={listing.listingID} className="col-md-6 col-lg-4 mb-4"> 
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title">{listing.title}</h5>

                      {/* Show Auto-Approval Status */}
                      
                      <p className={`badge ${listing.autoStatus === "Approved" ? "bg-success" : "bg-warning"}`}>
                        {listing.autoStatus === "Approved" ? "Auto-Approved ✅" : "Needs Review ⚠️"}
                      </p>

                      <div className="justify-content-between">
                        <div class="img"> 
                          <img src={listing.media?.[0]?.path.includes("exampleBuilding.jpg")? 
                            window.location.origin + "/" + listing.media?.[0]?.path : 
                            window.location.origin + "/api/media?id=" + listing.media?.[0]?.id} 
                            class="img-fluid" alt="image"/> 
                        </div>
                        <div class="btns"> 
                        <button
                          className="btn btn-outline-secondary m-2"
                          onClick={() => goToListing(listing.listingID)}
                        >
                          View
                        </button>
                        
                          <button
                            className="btn btn-success m-2"
                            onClick={() => handleAction(listing.listingID, "approved")}
                          >
                            Approve
                          </button>
                      

                        <button
                          className="btn btn-danger m-2"
                          onClick={() => handleAction(listing.listingID, "rejected")}
                        >
                          Reject
                        </button>
                        </div>
                        
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AdminListings;