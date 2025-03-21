package com.example.sturent.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.sturent.Entities.SearchHistory;
import com.example.sturent.Repositories.SearchHistoryRepository;

import java.util.*;

@Service
public class SearchHistoryService {

    @Autowired
    private SearchHistoryRepository searchHistoryRepository;

    public List<SearchHistory> getSearchHistoryByUserId(Long userId) {
        return searchHistoryRepository.findByUserId(userId);
    }

    public SearchHistory saveSearchHistory(Long userId, String searchQuery) {
        SearchHistory history = new SearchHistory(searchQuery, userId);
        return searchHistoryRepository.save(history);
    }

}
