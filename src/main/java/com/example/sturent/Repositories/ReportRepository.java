package com.example.sturent.Repositories;

import com.example.sturent.Entities.Report;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReportRepository extends JpaRepository<Report, Long> {

    // Custom query to find reports by their status
    List<Report> findAllByStatus(String status);

}

