package com.example.sturent.Entities;

import java.util.Date;

import jakarta.persistence.*;

@Entity
public class SearchHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long HistoryID;

    private String searchQuery;

    private Long userId;

    public SearchHistory() {
        
    }

    public SearchHistory(String searchQuery, Long userId) {
        this.searchQuery = searchQuery;
        this.userId =  userId;
    }

    public Long getHistoryID() {
        return HistoryID;
    }

    public void setHistoryID(Long historyID) {
        this.HistoryID =  historyID;
    }

    public String getSearchQuery() {
        return searchQuery;
    }

    public void setSearchQuery(String searchQuery) {
        this.searchQuery = searchQuery;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
