package com.example.sturent.Controllers;

import com.example.sturent.Entities.Recommendation;
import com.example.sturent.Services.RecommendationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationController {
    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @GetMapping
    public List<Recommendation> getRecommendations(@RequestParam Long userId, @RequestParam Long currentListingId) {
        return recommendationService.getRecommendations(userId, currentListingId);
    }
}

