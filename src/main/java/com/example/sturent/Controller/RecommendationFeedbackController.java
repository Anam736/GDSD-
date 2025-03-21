package com.example.sturent.Controller;

import com.example.sturent.Entities.RecommendationFeedback;
import com.example.sturent.Services.RecommendationFeedbackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/feedback")
public class RecommendationFeedbackController {

    @Autowired
    private RecommendationFeedbackService feedbackService;

    // Endpoint to submit feedback
    @PostMapping
    public ResponseEntity<?> submitFeedback(@RequestBody FeedbackRequest feedbackRequest) {
        try {
            // Save the feedback in the database
            RecommendationFeedback feedback = feedbackService.saveFeedback(feedbackRequest.getListingId(),
                                                                feedbackRequest.getUserId(),
                                                                feedbackRequest.getFeedbackType());
            return ResponseEntity.ok(feedback);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error saving feedback");
        }
    }

    // Endpoint to get feedback for a listing (optional)
    @GetMapping("/listing/{listingId}")
    public ResponseEntity<?> getFeedbackByListing(@PathVariable Long listingId) {
        try {
            // Retrieve all feedback for the listing
            return ResponseEntity.ok(feedbackService.getFeedbackByListing(listingId));
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error retrieving feedback");
        }
    }
}

// DTO for request payload
class FeedbackRequest {
    private Long listingId;
    private Long userId;
    private String feedbackType;

    // Getters and setters
    public Long getListingId() {
        return listingId;
    }

    public void setListingId(Long listingId) {
        this.listingId = listingId;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getFeedbackType() {
        return feedbackType;
    }

    public void setFeedbackType(String feedbackType) {
        this.feedbackType = feedbackType;
    }
}
