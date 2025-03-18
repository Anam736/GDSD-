package com.example.sturent.Services;

import com.example.sturent.Entities.Calendar;
import com.example.sturent.Repositories.CalendarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CalendarService {

    @Autowired
    private CalendarRepository calendarRepository;

    public List<Calendar> getEventsByUserId(Long userId) {
        return calendarRepository.findByUserId(userId);
    }

    public Calendar createEvent(Calendar event) {
        return calendarRepository.save(event);
    }

    public Optional<Calendar> getEventById(Long id) {
        return calendarRepository.findById(id);
    }

    public void deleteEvent(Long id) {
        calendarRepository.deleteById(id);
    }
}
