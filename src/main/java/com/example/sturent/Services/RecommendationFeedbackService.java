package com.example.sturent.Services;
import com.example.sturent.Entities.RecommendationFeedback;
import com.example.sturent.Repositories.RecommendationFeedbackRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RecommendationFeedbackService {

    @Autowired
    private RecommendationFeedbackRepository feedbackRepository;

    public RecommendationFeedback saveFeedback(Long listingId, String username, String feedbackType) {
        RecommendationFeedback feedback = new RecommendationFeedback();
        feedback.setListingId(listingId);
        feedback.setUsername(username);
        feedback.setFeedbackType(feedbackType);
        
        return feedbackRepository.save(feedback);
    }
}
