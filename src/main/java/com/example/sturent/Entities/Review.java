package com.example.sturent.Entities;

import java.util.Date;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.TemporalType;
import jakarta.persistence.*;

@Entity
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private int numericRating;
    private String description;
    private String title;
    @Temporal(TemporalType.DATE)
    private Date publishedDate;

    // Standardkonstruktor
    public Review() {}

    // Konstruktor mit Parametern
    public Review(int numericRating, String description, String title, Date publishedDate) {
        this.numericRating = numericRating;
        this.description = description;
        this.title = title;
        this.publishedDate = publishedDate;
    }

    // Getter und Setter

    public Long getId() {
        return id;
    }

    // Setter für ID (optional, je nach Anforderung)
    public void setId(Long id) {
        this.id = id;
    }

    public int getNumericRating() {
        return this.numericRating;
    }

    public void setNumericRating(int numericRating) {
        this.numericRating = numericRating;
    }

    public String getDescription() {
        return this.description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getTitle() {
        return this.title;
    }
    
    public void setTitle(String title) {
        this.title = title;
    }

    public Date getPublishedDate() {
        return this.publishedDate;
    }

    public void setPublishedDate(Date publishedDate) {
        this.publishedDate = publishedDate;
    }
}
