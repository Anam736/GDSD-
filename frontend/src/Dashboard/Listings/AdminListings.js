import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AdminListings.css";
import Footer from "../../footer";
import Header from "../../header";
import Disclaimer from '../../components/Disclaimer';
import { useNavigate } from "react-router-dom";
const listing_data = [{
  id: 1,
  title: 'a',
  img: '/images/apartment1.jpeg'
},
{
  id: 2,
  title: 'b',
  img: '/images/apartment2.jpeg'
},
{
  id: 3,
  title: 'c',
  img: '/images/apartment3.jpg'
},
{
  id: 4,
  title: 'd',
  img: '/images/apartment4.jpg'
},
{
  id: 5,
  title: 'e',
  img: '/images/apartment1.jpeg'
}
]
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

  const goToAdminDash = () => {
    navigate("/admin");
  }

  // Fetch pending listings
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch("/api/listings/pending");
        if (!response.ok) throw new Error("Failed to fetch listings");
        const data = await response.json();
        setListings(data);
      } catch (error) {
        console.error("Error fetching listings:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, []);

  // Handle Approve/Reject actions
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
      setListings(listings.filter((listing) => listing.id !== id));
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
      <div className="container my-4">
        <div className="d-flex justify-content-between mb-3">
          <div className="nav nav-tabs">
            <div className="tabs">
              <button className="tab">Students</button>
              <button className="tab">Landlords</button>
              {/* <button className="tab" onClick={goToAdminListings}>Listings</button> */}
              <button className="tab dashboard-tab" onClick={goToAdminDash}>Listings</button>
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
          {listing_data.length === 0 ? (
            <div className="text-center">No pending listings found.</div>
          ) : (
            listing_data.map((listing) => (
              <div key={listing.id} className="col-md-6 col-lg-4 mb-4"> 
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">{listing.title}</h5>
                    <div className="justify-content-between">
                      <div class="img"> <img src = {listing.img} class="img-fluid" alt="image"/> </div>
                      <div class="btns"> 
                      <button
                        className="btn btn-outline-secondary m-2"
                        onClick={() => goToListing(listing.id)}
                      >
                        View
                      </button>
                      <button
                        className="btn btn-success m-2"
                        onClick={() => handleAction(listing.id, "approved")}
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-danger m-2"
                        onClick={() => handleAction(listing.id, "rejected")}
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
      <Footer />
    </div>
  );
};

export default AdminListings;
