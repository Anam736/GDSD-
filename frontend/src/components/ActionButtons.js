import React from 'react';
import "../styles/ActionButtons.css";


function ActionButtons() {
  return (
    <div className="action-buttons">
      <button type="button" className="back-button">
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

