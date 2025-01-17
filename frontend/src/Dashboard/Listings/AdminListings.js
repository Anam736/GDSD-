// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./AdminListings.css";

// const AdminListings = () => {
//   const [listings, setListings] = useState([
//     { id: 1, name: "Pending Listing 1" },
//     { id: 2, name: "Pending Listing 2" },
//     { id: 3, name: "Pending Listing 3" },
//     { id: 4, name: "Pending Listing 4" },
//   ]);

//   const handleAction = (id, action) => {
//     console.log(`Listing ID: ${id}, Action: ${action}`);
//     alert(`Listing ${id} has been ${action}`);
//     if (action !== "view") {
//       setListings(listings.filter((listing) => listing.id !== id));
//     }
//   };

//   return (
//     <div className="container my-4">
//       <div className="d-flex justify-content-between mb-3">
//         <div className="nav nav-tabs">
//           <Link to="/students" className="nav-link">
//             Students
//           </Link>
//           <Link to="/landlords" className="nav-link">
//             Landlords
//           </Link>
//           <Link to="/listings" className="nav-link active">
//             Listings
//           </Link>
//           <Link to="/dashboard" className="nav-link ms-auto">
//             Dashboard
//           </Link>
//         </div>
//       </div>

//       <div className="input-group mb-4">
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Search Entry..."
//         />
//         <button className="btn btn-secondary">Search</button>
//       </div>

//       <div className="row">
//         {listings.map((listing) => (
//           <div key={listing.id} className="col-md-6 col-lg-4 mb-4">
//             <div className="card">
//               <div className="card-body">
//                 <h5 className="card-title">{listing.name}</h5>
//                 <div className="d-flex justify-content-between">
//                   <button
//                     className="btn btn-outline-secondary"
//                     onClick={() => handleAction(listing.id, "view")}
//                   >
//                     View
//                   </button>
//                   <button
//                     className="btn btn-success"
//                     onClick={() => handleAction(listing.id, "approved")}
//                   >
//                     Approve
//                   </button>
//                   <button
//                     className="btn btn-danger"
//                     onClick={() => handleAction(listing.id, "rejected")}
//                   >
//                     Reject
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AdminListings;


import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AdminListings.css";
import Footer from "../../footer";
import Header from "../../header";
import Disclaimer from '../../components/Disclaimer';
import { useNavigate } from "react-router-dom";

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
              <button className="tab" onClick={goToAdminListings}>Listings</button>
              <button className="tab dashboard-tab" onClick={goToAdminDash}>Listings</button>
            </div>
          </div>
        </div>

        <div className="input-group mb-4">
          <input
            type="text"
            className="form-control"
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
                    <div className="d-flex justify-content-between">
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => goToListing(listing.listingID)}
                      >
                        View
                      </button>
                      <button
                        className="btn btn-success"
                        onClick={() => handleAction(listing.listingID, "approved")}
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleAction(listing.listingID, "rejected")}
                      >
                        Reject
                      </button>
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
