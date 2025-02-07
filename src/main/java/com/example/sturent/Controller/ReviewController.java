package com.example.sturent.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.sturent.Entities.Review;
import com.example.sturent.Services.ReviewService;

import java.util.List;

@RestController
@RequestMapping("/reviews")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    // API to create a new review
    @PostMapping("/create")
    public ResponseEntity<Review> createReview(@RequestBody Review review) {
        try {
            Review savedReview = reviewService.createReview(review);
            return ResponseEntity.ok(savedReview);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(null);
        }
    }


    // API to get all website reviews
    @GetMapping("/all")
    public ResponseEntity<List<Review>> getAllWebsiteReviews() {
        List<Review> reviews = reviewService.getAllWebsiteReviews();
        return ResponseEntity.ok(reviews);
    }

    // API to get average rating for website reviews
    @GetMapping("/average-rating")
    public ResponseEntity<Double> getAverageRating() {
        double avgRating = reviewService.getAverageRating();
        return ResponseEntity.ok(avgRating);
    }
}
