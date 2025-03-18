import React, { useState, useEffect } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";


const Review = () => {
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [newReview, setNewReview] = useState({
    title: "",
    description: "",
    numericRating: "",
  });
  const [successMessage, setSuccessMessage] = useState("");


  // Fetch all reviews
  const fetchReviews = async () => {
    try {
      const response = await fetch("/reviews/all");
      if (!response.ok) throw new Error("Failed to fetch reviews");
      const data = await response.json();
      setReviews(data);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    }
  };

  // Fetch average rating
  const fetchAverageRating = async () => {
    try {
      const response = await fetch("/reviews/average-rating");
      if (!response.ok) throw new Error("Failed to fetch average rating");
      const avg = await response.json();
      setAverageRating(avg.toFixed(1));
    } catch (err) {
      console.error("Error fetching average rating:", err);
    }
  };

  // Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewReview({
      ...newReview,
      [name]: name === "numericRating" ? parseInt(value) : value,
    });
  };

  // Submit new review
  const handleSubmit = async (e) => {
    e.preventDefault();
    const username = sessionStorage.getItem("username");

    try {
      const reviewToSend = {
        ...newReview,
        publishedDate: new Date().toISOString().split("T")[0],
        username: username,
      };

      const response = await fetch("/reviews/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reviewToSend),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Backend error:", errorText);
        throw new Error("Failed to submit review");
      }

      setNewReview({ title: "", description: "", numericRating: 0 });
      setSuccessMessage("✅ Review created successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);

      fetchReviews();
      fetchAverageRating();
    } catch (err) {
      console.error("Error submitting review:", err);
    }
  };

  useEffect(() => {
    fetchReviews();
    fetchAverageRating();
  }, []);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
  };
  const getDaysAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    return diff === 0 ? "Today" : `${diff} day${diff > 1 ? "s" : ""} ago`;
  };

  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">What our customers say</h2>

      <div className="mb-5 text-center">
        <h4 className="fw-semibold">Overall Rating</h4>
        <div className="d-flex justify-content-center align-items-center fs-4">
          <i className="bi bi-star-fill text-warning me-2"></i>
          <span className="fw-bold text-warning">{averageRating}</span>
          <span className="text-muted ms-1">/ 5</span>
        </div>
      </div>

      {/* Write a Review */}
      <div className="mb-5">
        <h4 className="fw-bold mb-3">Write a Review</h4>
        {successMessage && (
  <div className="alert alert-success" role="alert">
    {successMessage}
  </div>
)}

        <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">
          <div className="mb-3">
            <input type="text" className="form-control" name="title" placeholder="Title" value={newReview.title} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <textarea className="form-control" name="description" placeholder="Description" rows="4" value={newReview.description} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <input type="number" className="form-control" name="numericRating" placeholder="Rating (1 to 5)" min="1" max="5" value={newReview.numericRating} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary">Submit Review</button>
        </form>
      </div>

      {/* Reviews List */}
      <h4 className="fw-bold mb-3">All Reviews</h4>
      {reviews.length === 0 ? (
        <p className="text-muted">No reviews yet.</p>
      ) : (
        <div className="row">
          {reviews.map((review) => (
            <div key={review.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card shadow-sm p-3 h-100">
                <div className="d-flex align-items-center mb-2">
                  <div className="avatar bg-primary text-white rounded-circle d-flex justify-content-center align-items-center me-2" style={{ width: '40px', height: '40px' }}>
                    {review.reviewingUser?.username?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <h6 className="mb-0">{review.reviewingUser?.username || 'Anonymous'}</h6>
                    <small className="text-muted">{getDaysAgo(review.publishedDate)}</small>
                  </div>
                </div>
                <h5 className="text-dark">{review.title}</h5>
                <p className="text-muted">{review.description}</p>
                <div className="mb-2" style={{ color: "#ffc107" }}>
                  {Array.from({ length: review.numericRating }, (_, i) => (
                    <i key={i} className=" bi-star-fill me-1"></i>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

};

export default Review;
