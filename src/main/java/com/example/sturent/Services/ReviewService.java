package com.example.sturent.Services;
import java.util.Optional;
import com.example.sturent.Entities.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.sturent.Entities.Review;
import com.example.sturent.Repositories.ReviewRepository;
import java.util.List;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    // Create a new review
    public Review createReview(Review review) {
        Optional<Review> existing = reviewRepository.findByReviewingUser(review.getReviewingUser());
    
        if (existing.isPresent()) {
            throw new RuntimeException("You have already submitted a review.");
        }
    
        return reviewRepository.save(review);
    }

    // Get all website reviews
    public List<Review> getAllWebsiteReviews() {
        return reviewRepository.findAll();
    }

    // Get average rating for website reviews
    public double getAverageRating() {
        List<Review> reviews = reviewRepository.findAll();
        if (reviews.isEmpty()) {
            return 0.0;
        }
        double totalRating = reviews.stream().mapToDouble(Review::getNumericRating).sum();
        return totalRating / reviews.size();
    }
}
