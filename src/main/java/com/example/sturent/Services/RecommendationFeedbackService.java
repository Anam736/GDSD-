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

    public RecommendationFeedback saveFeedback(Long listingId, Long userId, String feedbackType) {
        RecommendationFeedback feedback = new RecommendationFeedback();
        feedback.setListingId(listingId);
        feedback.setUserId(userId);
        feedback.setFeedbackType(feedbackType);
        
        return feedbackRepository.save(feedback);
    }

    public List<RecommendationFeedback> getFeedbackByListing(Long listingId) {
        return feedbackRepository.findByListingId(listingId);
    }

    public Optional<RecommendationFeedback> getUserFeedback(Long listingId, Long userId) {
        return feedbackRepository.findByListingIdAndUserId(listingId, userId).stream().findFirst();
    }
}
