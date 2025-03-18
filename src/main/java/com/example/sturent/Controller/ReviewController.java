package com.example.sturent.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.sturent.DTO.Reviewdto;
import com.example.sturent.Entities.Review;
import com.example.sturent.Entities.User;
import com.example.sturent.Repositories.UserRepository;
import com.example.sturent.Services.ReviewService;

import java.sql.Date;
import java.util.List;

@RestController
@RequestMapping("/reviews")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @Autowired
    private UserRepository userRepository;

    // API to create a new review using ReviewDTO
    @PostMapping("/create")
    public ResponseEntity<Review> createReview(@RequestBody Reviewdto dto) {
        try {
            User user = userRepository.findByUsername(dto.username)
                    .orElseThrow(() -> new RuntimeException("User not found"));
    
            Review review = new Review(); // ✅ moved this up
    
            review.setTitle(dto.title);
            review.setDescription(dto.description);
            review.setNumericRating(dto.numericRating);
            review.setPublishedDate(Date.valueOf(dto.publishedDate));
            review.setReviewingUser(user); // ✅ no more error
    
            Review savedReview = reviewService.createReview(review);
            return ResponseEntity.ok(savedReview);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body(null);
        }
    }
    
    
    // Get all website reviews
    @GetMapping("/all")
    public ResponseEntity<List<Review>> getAllWebsiteReviews() {
        List<Review> reviews = reviewService.getAllWebsiteReviews();
        return ResponseEntity.ok(reviews);
    }

    // Get average rating
    @GetMapping("/average-rating")
    public ResponseEntity<Double> getAverageRating() {
        double avgRating = reviewService.getAverageRating();
        return ResponseEntity.ok(avgRating);
    }
}
