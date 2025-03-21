package com.example.sturent.Services;

import com.example.sturent.Entities.Listing;
import com.example.sturent.Entities.Recommendation;
import com.example.sturent.Entities.RecommendationFeedback;
import com.example.sturent.Repositories.ListingRepository;
import com.example.sturent.Repositories.RecommendationFeedbackRepository;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.ArrayList;
import java.util.stream.Collectors;

@Service
public class RecommendationService {
    private final ListingRepository listingRepository;
    private final RecommendationFeedbackRepository feedbackRepository;

    public RecommendationService(ListingRepository listingRepository,
            RecommendationFeedbackRepository feedbackRepository) {
        this.listingRepository = listingRepository;
        this.feedbackRepository = feedbackRepository;
    }

    public List<Recommendation> getRecommendations(Long userId, Long currentListingId) {
        List<Listing> listings = listingRepository.findByApprovedTrue();
        Listing currentListing = listingRepository.findById(currentListingId).orElse(null);
        if (currentListing == null) return Collections.emptyList();

        List<Long> dislikedListings = feedbackRepository.findByUserId(userId)
                .stream()
                .filter(feedback -> "dislike".equals(feedback.getFeedbackType()))
                .map(RecommendationFeedback::getListingId)
                .collect(Collectors.toList());

        return listings.stream()
            .filter(listing -> !listing.getListingID().equals(currentListingId)) 
            .filter(listing -> !dislikedListings.contains(listing.getListingID()))  
            .map(listing -> {
                int score = 0;
                List<String> similarAttributes = new ArrayList<>(); 

                // Price
                float priceDifference = Math.abs(listing.getPrice() - currentListing.getPrice());
                if (priceDifference <= 100) {
                    score += 5;
                    similarAttributes.add("price");
                } else if (priceDifference <= 300) {
                    score += 3;
                } else {
                    score += 1;
                }

                // Size
                float sizeDifference = Math.abs(listing.getSize() - currentListing.getSize());
                if (sizeDifference <= 5) {
                    score += 5;
                    similarAttributes.add("size");
                } else if (sizeDifference <= 10) {
                    score += 3;
                } else {
                    score += 1;
                }

                // Furnished
                if (currentListing.getFurnished() != null && listing.getFurnished() != null && listing.getFurnished().equals(currentListing.getFurnished())) {
                    score += 5;
                    similarAttributes.add("furnished");
                }

                // Rooms
                if (listing.getNumberRooms() == currentListing.getNumberRooms()) {
                    score += 5;
                    similarAttributes.add("numberRooms");
                } else if (Math.abs(listing.getNumberRooms() - currentListing.getNumberRooms()) == 1) {
                    score += 3;
                }

                // Distance
                float distanceDifference = Math.abs(listing.getDistance() - currentListing.getDistance());
                if (distanceDifference <= 1) {
                    score += 5;
                    similarAttributes.add("distance");
                } else if (distanceDifference <= 3) {
                    score += 3;
                } else {
                    score += 1;
                }

                return new Recommendation(
                        listing.getListingID(), listing.getTitle(), listing.getAddress(),
                        listing.getPrice(), listing.getSize(), listing.getFurnished(),
                        listing.getNumberRooms(), listing.getDistance(),
                        "Similarity Score: " + score, 
                        similarAttributes 
                );
            })
            .filter(recommendation -> !recommendation.getSimilarAttributes().isEmpty()) 
            .sorted((a, b) -> {
                int scoreA = Integer.parseInt(a.getReason().replaceAll("\\D+", "")); 
                int scoreB = Integer.parseInt(b.getReason().replaceAll("\\D+", ""));
                return Integer.compare(scoreB, scoreA); 
            })
            .collect(Collectors.toList());
    }
}
