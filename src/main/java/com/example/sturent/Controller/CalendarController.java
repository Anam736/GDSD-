package com.example.sturent.Controller;

import com.example.sturent.Entities.Calendar;
import com.example.sturent.Services.CalendarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/calendar")
public class CalendarController {

    @Autowired
    private CalendarService calendarService;

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Calendar>> getUserEvents(@PathVariable Long userId) {
        return ResponseEntity.ok(calendarService.getEventsByUserId(userId));
    }

    @PostMapping("/add")
    public ResponseEntity<Calendar> createEvent(@RequestBody Calendar event) {
        return ResponseEntity.ok(calendarService.createEvent(event));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Optional<Calendar>> getEvent(@PathVariable Long id) {
        return ResponseEntity.ok(calendarService.getEventById(id));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteEvent(@PathVariable Long id) {
        calendarService.deleteEvent(id);
        return ResponseEntity.ok("Calendar event deleted successfully.");
    }
}
