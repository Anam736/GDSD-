import React from "react";
import "../styles/PriceSection.css";

function PriceSection({ formData, handleChange }) {
  return (
    <div className="section price-input-section">
      <h2>Price</h2>
      <div className="form-group">
        {/* Description Text */}
        <p className="description-text">
          Please enter your wished price for one month of Rent:
        </p>
        <div className="input-wrapper">
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="e.g., 1000"
            className="price-input"

          />
          <span className="currency-symbol"><i class="bi bi-currency-euro"></i></span>

        </div>
      </div>
      <a href="#home" className="help-link mt-3 d-block text-right">
        Help
      </a>
    </div>
  );
}

export default PriceSection;
