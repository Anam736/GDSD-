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

}
