package com.example.sturent.Services;

import com.example.sturent.Entities.Report;
import com.example.sturent.Repositories.ReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ReportService {

    @Autowired
    private ReportRepository reportRepository;

    // Create a new report
    public Report createReport(Report report) {
        return reportRepository.save(report);
    }

    // Close a specific report by updating the status
    public Report closeReport(Long id) {
        Optional<Report> reportOptional = reportRepository.findById(id);
        if (reportOptional.isPresent()) {
            Report report = reportOptional.get();
            report.setstatus("closed");
            return reportRepository.save(report);
        }
        return null;
    }

    // Delete a report
    public boolean deleteReport(Long id) {
        if (reportRepository.existsById(id)) {
            reportRepository.deleteById(id);
            return true;
        }
        return false;
    }

    // Get a specific report by ID
    public Report getReportById(Long id) {
        Optional<Report> reportOptional = reportRepository.findById(id);
        return reportOptional.orElse(null);
    }

    // Get all reports with a specific status (open or closed)
    public List<Report> getAllReportsByStatus(String status) {
        return reportRepository.findAllByStatus(status);
    }

    // Get all reports (both open and closed)
    public List<Report> getAllReports() {
        return reportRepository.findAll();
    }
}
