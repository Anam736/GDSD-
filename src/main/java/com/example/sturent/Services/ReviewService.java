package com.example.sturent.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.sturent.Entities.Review;
import com.example.sturent.Repositories.ReviewRepository;
import java.util.Date;


@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    public void resetDatabase() {
        reviewRepository.deleteAll(); 
        
        Review review0 = new Review(5, "This is an example review", "Example Review", new Date());
        Review review1 = new Review(4, "This is an example review", "Example Review", new Date());
        Review review2 = new Review(3, "This is an example review", "Example Review", new Date());
        Review review3 = new Review(2, "This is an example review", "Example Review", new Date());
        Review review4 = new Review(1, "This is an example review", "Example Review", new Date());

        reviewRepository.save(review0);
        reviewRepository.save(review1);
        reviewRepository.save(review2);
        reviewRepository.save(review3);
        reviewRepository.save(review4);
    }

}
