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
import java.util.Map;
import java.util.HashMap;

@Service
public class RecommendationService {
    private static final double radius = 6371; 
    private final ListingRepository listingRepository;
    private final RecommendationFeedbackRepository feedbackRepository;

    public RecommendationService(ListingRepository listingRepository,
                                 RecommendationFeedbackRepository feedbackRepository) {
        this.listingRepository = listingRepository;
        this.feedbackRepository = feedbackRepository;
    }

    private double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
    double deltaLat = Math.toRadians(lat2 - lat1);
    double deltaLon = Math.toRadians(lon2 - lon1);
    double haversineFormula = Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
               Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
               Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
    double centralAngle = 2 * Math.atan2(Math.sqrt(haversineFormula), Math.sqrt(1 - haversineFormula));
    double distance = radius * centralAngle; 
    return distance;
    }

    public List<Recommendation> getRecommendations(String username, Long currentListingId) {
        List<Listing> listings = listingRepository.findByApprovedTrue();
        Listing currentListing = listingRepository.findById(currentListingId).orElse(null);
        if (currentListing == null) return Collections.emptyList();

        List<Long> dislikedListings = feedbackRepository.findByUsername(username)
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
                Map<String, Integer> attributeScores = new HashMap<>();

            // Price 
            float priceDifference = Math.abs(listing.getPrice() - currentListing.getPrice());
            int priceScore = 0;
            if (priceDifference <= 100) {
                priceScore = 5;
                similarAttributes.add("price");
            } else if (priceDifference <= 300) {
                priceScore = 3;
            } else {
                priceScore = 1;
            }
            score += priceScore;
            attributeScores.put("Price", priceScore);

            // Size
            float sizeDifference = Math.abs(listing.getSize() - currentListing.getSize());
            int sizeScore = 0;
            if (sizeDifference <= 15) {
                sizeScore = 5;
                similarAttributes.add("size");
            } else if (sizeDifference <= 30) {
                sizeScore = 3;
            } else {
                sizeScore = 1;
            }
            score += sizeScore;
            attributeScores.put("Size", sizeScore);

            // Furnished
            int furnishedScore = 0;
            if (listing.getFurnished().equals(currentListing.getFurnished())) {
                furnishedScore = 5;
                similarAttributes.add("furnished");
            }
            score += furnishedScore;
            attributeScores.put("Furnished", furnishedScore);

            // Room count
            int roomCountScore = 0;
            if (listing.getNumberRooms() == currentListing.getNumberRooms()) {
                roomCountScore = 5;
                similarAttributes.add("numberRooms");
            } else if (Math.abs(listing.getNumberRooms() - currentListing.getNumberRooms()) == 1) {
                roomCountScore = 3;
            }
            score += roomCountScore;
            attributeScores.put("Room Count", roomCountScore);

            // Distance
            double realDistance = calculateDistance(
                currentListing.getLat(), currentListing.getLon(), 
                listing.getLat(), listing.getLon()
            );
            int distanceScore = 0;
            if (realDistance <= 2) {
                distanceScore = 10;
                similarAttributes.add("very close (under 2km)");
            } else if (realDistance <= 5) {
                distanceScore = 7;
                similarAttributes.add("nearby (under 5km)");
            } else if (realDistance <= 10) {
                distanceScore = 4;
            } else {
                distanceScore = 1;
            }
            score += distanceScore;
            attributeScores.put("Distance", distanceScore);

            // Build year
            int buildYearDifference = Math.abs(listing.getBuildYear() - currentListing.getBuildYear());
            int buildYearScore = 0;
            if (buildYearDifference <= 3) {
                buildYearScore = 5;
                similarAttributes.add("buildYear");
            } else if (buildYearDifference <= 10) {
                buildYearScore = 3;
            } else {
                buildYearScore = 1;
            }
            score += buildYearScore;
            attributeScores.put("Build Year", buildYearScore);

            // Heating
            int heatingTypeScore = 0;
            if (listing.getTypeHeating() != null && listing.getTypeHeating().equals(currentListing.getTypeHeating())) {
                heatingTypeScore = 5;
                similarAttributes.add("heatingType");
            }
            score += heatingTypeScore;
            attributeScores.put("Heating Type", heatingTypeScore);

            return new Recommendation(
                listing.getListingID(), listing.getTitle(), listing.getAddress(),
                listing.getPrice(), listing.getSize(), listing.getFurnished(),
                listing.getNumberRooms(), (float) realDistance, 
                "Similarity Score: " + score,
                similarAttributes,
                attributeScores 
            );
            })
            .filter(recommendation -> !recommendation.getSimilarAttributes().isEmpty()) 
            .sorted((Recommendation a, Recommendation b) -> { 
                int scoreA = Integer.parseInt(a.getReason().replaceAll("\\D+", "")); 
                int scoreB = Integer.parseInt(b.getReason().replaceAll("\\D+", ""));
                return Integer.compare(scoreB, scoreA); 
            })
            .collect(Collectors.toList());
    }
}