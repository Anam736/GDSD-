package com.example.sturent.Controller;

import org.apache.catalina.connector.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.annotation.MergedAnnotations.Search;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.sturent.Entities.SearchHistory;
import com.example.sturent.Services.SearchHistoryService;

import java.util.*;

@RestController
@RequestMapping("/api/searchHistory")
public class SearchHistoryController {

    @Autowired
    private SearchHistoryService searchHistoryService;

    @PostMapping("/save")
    public ResponseEntity<?> saveQuery(@RequestParam(value = "query") String searchQuery, @RequestParam(value = "userId") Long userId) {
        try {
            SearchHistory history = searchHistoryService.saveSearchHistory(userId, searchQuery);
            return ResponseEntity.ok(history);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error adding history entry: " + e.getMessage());
        }
    }

    @GetMapping("/get")
    public ResponseEntity<?> getHistory(@RequestParam Long userId) {
        try {
            List<SearchHistory> history = searchHistoryService.getSearchHistoryByUserId(userId);
            if(history.isEmpty())
                return ResponseEntity.status(404).body("Error getting history: No history found for this user");
            return ResponseEntity.ok(history);
        } catch(Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error getting history: " + e.getMessage());
        }
    }

}
