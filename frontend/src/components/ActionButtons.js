import React from 'react';
import "../styles/ActionButtons.css";
import { useNavigate } from "react-router-dom";


function ActionButtons() {

  const navigate = useNavigate();
  
  const goToHome = () => navigate("/");

  return (
    <div className="action-buttons">
      <button type="button" className="back-button" onClick={goToHome}>
        Back
      </button>
      <div className="right-buttons">
        <button type="submit" className="save-button">
          Save
        </button>
        <button type="submit" className="publish-button">
          Publish
        </button>
      </div>
    </div>
  );
}

export default ActionButtons;

