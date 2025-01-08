package com.example.sturent.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Controller;
import com.example.sturent.Services.ListingService;
import com.example.sturent.Services.MediaService;
import com.example.sturent.Services.UserService;
import com.example.sturent.Services.ReportService;
import com.example.sturent.Services.ReviewService;

@Controller
public class DatabaseController {
    
    @Autowired
    private UserService userService;

    @Autowired
    private MediaService mediaService;

    @Autowired
    private ListingService listingService;

    @Autowired
    private ReportService reportService;

    @Autowired
    private ReviewService reviewService;

    @PostMapping("/api/database/reset") 
    public String resetDatabase() {
        userService.resetDatabase();
        mediaService.resetDatabase();
        //TODO
        //listingService.resetDatabase();
        reportService.resetDatabase();
        reviewService.resetDatabase();
        return "Empty Database and filled it with new example data";
    }
}
