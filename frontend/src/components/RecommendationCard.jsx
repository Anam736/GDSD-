import React, { useState } from "react";
import "../styles/RecommendationCard.css";

import { Bar, Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  ArcElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  ArcElement,
  PointElement,
  Title,
  Tooltip,
  Legend, 
  Filler
);

function RecommendationCard({
  recommendation,
  recommendations,
  username,
  onFeedbackChange,
  currentListingPrice,
  currentListingFurnished,
  sortCriteria,
}) {
  const [feedback, setFeedback] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const priceDifference = recommendation.price - currentListingPrice;
  const priceDifferenceText =
    priceDifference >= 0
      ? `+€${Math.abs(priceDifference)}`
      : `-€${Math.abs(priceDifference)}`;
  let similarityScore;
  let chartData;
  let chartTitle;
  let ChartComponent = Bar;
  let totalDistance = 0;
  recommendations.forEach((rec) => {
    totalDistance += rec.distance;
  });
  const medianDistance = totalDistance / recommendations.length;

  const handleFeedback = async (type) => {
    setFeedback(type);

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          listingId: recommendation.listingID,
          username: username,
          feedbackType: type,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit feedback");
      }

      if (type === "dislike") {
        setFeedbackMessage("We won't recommend this listing for you anymore.");
      }
      if (onFeedbackChange) {
        onFeedbackChange(recommendation.listingID, type);
      }
    } catch (error) {
      console.error("Error sending feedback:", error);
    }
  };

  const getFurnishingStatus = (recommendation) => {
    if (recommendation.furnished === true) {
      if (currentListingFurnished === true) {
        return "furnished";
      } else {
        return "";
      }
    } else if (recommendation.furnished === false) {
      if (currentListingFurnished === false) {
        return "unfurnished";
      } else {
        return "";
      }
    }
  };

  const getSimilarityScore = (reason) => {
    const match = reason.match(/(\d+)/);
    return match ? match[0] : "";
  };

  const getSimilarityRanking = (score) => {
    if (score <= 15) {
      return "Decent";
    } else if (score <= 25) {
      return "Good";
    } else {
      return "Very good";
    }
  };

  similarityScore = parseInt(getSimilarityScore(recommendation.reason));

  if (sortCriteria === "price") {
    ChartComponent = Bar;
    chartData = {
      labels: ["Price Comparison"],
      datasets: [
        {
          label: "Current Listing",
          data: [currentListingPrice],
          backgroundColor: "rgba(54, 162, 235, 0.6)",
        },
        {
          label: recommendation.title,
          data: [recommendation.price],
          backgroundColor: "rgba(255, 99, 132, 0.6)",
        },
      ],
    };
    chartTitle = "Price Comparison (€)";
  } else if (sortCriteria === "distance") {
    ChartComponent = Line;
    chartData = {
      labels: ["Current Listing", recommendation.title],
      datasets: [
        {
          label: "Distance (km)",
          data: [0, recommendation.distance],
          borderColor: "rgba(255, 99, 132, 0.6)",
          backgroundColor: "rgba(255, 99, 132, 0.2)",
          fill: true,
          yAxisID: "y",
        },
        {
          label: "Median Distance",
          data: [medianDistance, medianDistance],
          borderColor: "rgba(54, 162, 235, 0.8)",
          borderDash: [5, 5],
          pointRadius: 0,
          yAxisID: "y",
        },
      ],
    };
    chartTitle = "Distance Comparison (km)";
  } else if (sortCriteria === "similarity") {
    ChartComponent = Pie; 
    let attributeScoreWeigths = recommendation.attributeScores;
    let attributeLabels = Object.keys(attributeScoreWeigths);
    let attributeScores = Object.values(attributeScoreWeigths);
    chartData = {
      labels: attributeLabels,
      datasets: [
        {
          label: "Attribute Similarity Score (%)",
          data: attributeScores,
          backgroundColor: [
            "rgba(255, 99, 132, 0.6)",
            "rgba(54, 162, 235, 0.6)",
            "rgba(255, 206, 86, 0.6)",
            "rgba(75, 192, 192, 0.6)",
            "rgba(153, 102, 255, 0.6)",
            "rgba(255, 159, 64, 0.6)",
            "rgba(131, 78, 127, 0.6)",
          ],
        },
      ],
    };
    chartTitle = "Similarity Score (%)";
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false, 
    plugins: {
      title: { display: true, text: chartTitle },
    },
  };

  return (
    <div className="recommendation-card">
      <h3>{recommendation.title}</h3>
      <p>
        <b>Price:</b> €{recommendation.price}{" "}
        <span style={{ color: priceDifference >= 0 ? "red" : "green" }}>
          ({priceDifferenceText})
        </span>
      </p>
      <p>
        <b>Apart by:</b> {recommendation.distance} km
      </p>
      <p>
        <b>Similarity Score Overall:</b> {similarityScore} (
        {getSimilarityRanking(similarityScore)})
      </p>
      <div className="chart-container">
        <ChartComponent data={chartData} options={chartOptions} />
      </div>
      <div className="similar-attributes">
        <strong>Most similar attributes are:</strong>
        <ul>
          {recommendation.similarAttributes?.map((attr, index) =>
            attr.toLowerCase() === "furnished" ? null : (
              <li key={index}>{attr}</li>
            )
          )}
          {getFurnishingStatus(recommendation) && (
            <li>{getFurnishingStatus(recommendation)}</li>
          )}
        </ul>
      </div>

      <div className="feedback-buttons">
        <a
          onClick={() => handleFeedback("dislike")}
          disabled={feedback === "dislike"}
          style={{
            color: "red",
            textDecoration: "underline",
            cursor: "pointer",
          }}
        >
          Do not recommend this anymore.
        </a>
      </div>

      {feedbackMessage && (
        <div className="feedback-message">
          <p>{feedbackMessage}</p>
        </div>
      )}
    </div>
  );
}

export default RecommendationCard;