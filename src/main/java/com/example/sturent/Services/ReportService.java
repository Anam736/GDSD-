package com.example.sturent.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.sturent.Entities.Report;
import com.example.sturent.Repositories.ReportRepository;


@Service
public class ReportService {

    @Autowired
    private ReportRepository reportRepository;

}
