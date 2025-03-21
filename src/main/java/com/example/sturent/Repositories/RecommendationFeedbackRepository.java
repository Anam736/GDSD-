package com.example.sturent.Repositories;
import com.example.sturent.Entities.RecommendationFeedback;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RecommendationFeedbackRepository extends JpaRepository<RecommendationFeedback, Long> {
    List<RecommendationFeedback> findByListingIdAndUserId(Long listingId, Long userId);
    List<RecommendationFeedback> findByListingId(Long listingId);
    List<RecommendationFeedback> findByUserId(Long userId);
}
