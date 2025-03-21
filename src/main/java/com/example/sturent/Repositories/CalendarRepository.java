package com.example.sturent.Repositories;

import com.example.sturent.Entities.Calendar;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CalendarRepository extends JpaRepository<Calendar, Long> {
    // All calendar events for user
    List<Calendar> findByUserId(Long userId); 
}
