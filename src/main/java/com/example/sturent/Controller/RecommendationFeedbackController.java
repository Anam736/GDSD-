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

    @PostMapping
    public ResponseEntity<?> submitFeedback(@RequestBody FeedbackRequest feedbackRequest) {
        try {
            RecommendationFeedback feedback = feedbackService.saveFeedback(feedbackRequest.getListingId(),
                                                                feedbackRequest.getUsername(),
                                                                feedbackRequest.getFeedbackType());
            return ResponseEntity.ok(feedback);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error saving feedback");
        }
    }
}

class FeedbackRequest {
    private Long listingId;
    private String username;
    private String feedbackType;

    // Getters and setters
    public Long getListingId() {
        return listingId;
    }

    public void setListingId(Long listingId) {
        this.listingId = listingId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getFeedbackType() {
        return feedbackType;
    }

    public void setFeedbackType(String feedbackType) {
        this.feedbackType = feedbackType;
    }
}
