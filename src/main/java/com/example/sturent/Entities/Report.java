package com.example.sturent.Entities;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String description;
    private String reason;
    private String status;

    // Standardkonstruktor
    public Report() {}

    // Konstruktor mit Parametern
    public Report(String description, String reason, String status) {
        this.description = description;
        this.reason = reason;
        this.status = status;
    }

    // Getter und Setter

    public Long getId() {
        return id;
    }

    // Setter für ID (optional, je nach Anforderung)
    public void setId(Long id) {
        this.id = id;
    }

    public String getDescription() {
        return this.description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getReason() {
        return this.reason;
    }
    
    public void setReason(String reason) {
        this.reason = reason;
    }

    public String getstatus() {
        return this.status;
    }

    public void setstatus(String status) {
        this.status = status;
    }
}
