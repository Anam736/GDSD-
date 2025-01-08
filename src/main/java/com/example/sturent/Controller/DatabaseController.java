package com.example.sturent.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Controller;
import com.example.sturent.Services.ListingService;
import com.example.sturent.Services.MediaService;
import com.example.sturent.Services.UserService;

@Controller
public class DatabaseController {
    
    @Autowired
    private UserService userService;

    @Autowired
    private MediaService mediaService;

    @Autowired
    private ListingService listingService;

    @PostMapping("/api/database/reset") 
    public String resetDatabase() {
        userService.resetDatabase();
        mediaService.resetDatabase();
        //TODO
        //listingService.resetDatabase();
        return "Empty Database and filled it with new example data";
    }
}
