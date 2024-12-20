import React from "react";
import "../styles/Testimonials.css";

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <h2>Our customers trust us!</h2>
      <div className="testimonials-container">
        {["student1", "student2", "student3", "student4"].map(
          (student, index) => (
            <div className="testimonial-card" key={index}>
              <div className="testimonial-img">
                <img
                  src={`images/${student}.jpg`}
                  className="testimonial-image"
                  alt={`Testimonial ${index + 1}`}
                />
              </div>
              <div className="testimonial-stars">★★★★★</div>
              <p>
                Fantastic platform for students! I'll definitely be recommending
                this to my friends.
              </p>
            </div>
          )
        )}
      </div>
    </section>
  );
};

export default Testimonials;
