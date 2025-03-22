package com.example.sturent.Controller;
import com.example.sturent.Repositories.ReviewRepository;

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
@RequestMapping("/api/reviews")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ReviewRepository reviewRepository; // ✅ ADD THIS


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
            return ResponseEntity.status(400).body(null); // Or return error message
        }
        
    }
    // In ReviewController.java

@PutMapping("/update")
public ResponseEntity<Review> updateReview(@RequestBody Reviewdto dto) {
    try {
        User user = userRepository.findByUsername(dto.username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Review existingReview = reviewRepository.findByReviewingUser(user)
                .orElseThrow(() -> new RuntimeException("Review not found for update"));

        existingReview.setTitle(dto.title);
        existingReview.setDescription(dto.description);
        existingReview.setNumericRating(dto.numericRating);
        existingReview.setPublishedDate(Date.valueOf(dto.publishedDate));

        Review updatedReview = reviewRepository.save(existingReview);
        return ResponseEntity.ok(updatedReview);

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
