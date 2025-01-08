package com.example.sturent.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.sturent.Entities.Report;
import com.example.sturent.Repositories.ReportRepository;


@Service
public class ReportService {

    @Autowired
    private ReportRepository reportRepository;

    public void resetDatabase() {
        reportRepository.deleteAll();
        
        Report report0 = new Report("This is an example report", "Example Reason", "Open");
        Report report1 = new Report("This is an example report", "Example Reason", "Open");
        Report report2 = new Report("This is an example report", "Example Reason", "Open");
        Report report3 = new Report("This is an example report", "Example Reason", "Closed");
        Report report4 = new Report("This is an example report", "Example Reason", "Closed");

        reportRepository.save(report0);
        reportRepository.save(report1);
        reportRepository.save(report2);
        reportRepository.save(report3);
        reportRepository.save(report4);
    }

}
