package com.example.sturent.Controller;

import com.example.sturent.Entities.Report;
import com.example.sturent.Repositories.ReportRepository;
import com.example.sturent.Repositories.UserRepository;
import com.example.sturent.Services.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    @Autowired
    private ReportService reportService;

    @Autowired
    private UserRepository userRepository;


    // Create a new report
    @PostMapping("/report")
    public ResponseEntity<Report> createReport(@RequestBody Report report) {
        Report createdReport = reportService.createReport(report);
        return new ResponseEntity<>(createdReport, HttpStatus.CREATED);
    }

    // Close a specific report
    @PutMapping("/close/{id}")
    public ResponseEntity<Report> closeReport(@PathVariable Long id) {
        Report closedReport = reportService.closeReport(id);
        if (closedReport != null) {
            return new ResponseEntity<>(closedReport, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // Delete a report
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReport(@PathVariable Long id) {
        boolean isDeleted = reportService.deleteReport(id);
        if (isDeleted) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // Get a specific report
    @GetMapping("/{id}")
    public ResponseEntity<Report> getReport(@PathVariable Long id) {
        Report report = reportService.getReportById(id);
        if (report != null) {
            return new ResponseEntity<>(report, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // Get all open reports
    @GetMapping("/open")
    public ResponseEntity<List<Report>> getAllOpenReports() {
        List<Report> reports = reportService.getAllReportsByStatus("open");
        return new ResponseEntity<>(reports, HttpStatus.OK);
    }

    // Get all closed reports
    @GetMapping("/closed")
    public ResponseEntity<List<Report>> getAllClosedReports() {
        List<Report> reports = reportService.getAllReportsByStatus("closed");
        return new ResponseEntity<>(reports, HttpStatus.OK);
    }

    // Get all reports
    @GetMapping
    public ResponseEntity<List<Report>> getAllReports() {
        List<Report> reports = reportService.getAllReports();
        return new ResponseEntity<>(reports, HttpStatus.OK);
    }
    
    // Check if username exists
    @GetMapping("/exists/{username}")
    public boolean doesUserExist(@PathVariable String username) {
        return userRepository.existsByUsername(username);
    }

}
