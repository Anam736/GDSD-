package com.example.sturent.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Controller;

import com.example.sturent.Services.DatabaseService;

@Controller
public class DatabaseController {
    
    @Autowired
    private DatabaseService databaseService;

    @PostMapping("/api/database/reset") 
    public ResponseEntity<?> resetDatabase() {
        try {
            databaseService.resetDatabase();
            return ResponseEntity.ok("Empty Database and filled it with new example data");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error resting database: " + e.getMessage());
        }
    }
}
