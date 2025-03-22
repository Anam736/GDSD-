package com.example.sturent.Repositories;


import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import com.example.sturent.Entities.SearchHistory;

public interface SearchHistoryRepository extends JpaRepository<SearchHistory, Long>, JpaSpecificationExecutor<SearchHistory> {
    List<SearchHistory> findByUserId(Long userID);
}
