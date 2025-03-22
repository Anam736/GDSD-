package com.example.sturent.Entities;

import java.util.Date;

import com.fasterxml.jackson.annotation.JsonIgnore;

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

    @OneToOne
    @JoinColumn(name = "user_id", unique = true)
    private User reviewingUser; // ✅ This field links the review to a user

    // Default Constructor
    public Review() {}

    // Constructor without user
    public Review(int numericRating, String description, String title, Date publishedDate) {
        this.numericRating = numericRating;
        this.description = description;
        this.title = title;
        this.publishedDate = publishedDate;
    }

    // Constructor with user
    public Review(int numericRating, String description, String title, Date publishedDate, User reviewingUser) {
        this.numericRating = numericRating;
        this.description = description;
        this.title = title;
        this.publishedDate = publishedDate;
        this.reviewingUser = reviewingUser;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public int getNumericRating() {
        return numericRating;
    }

    public void setNumericRating(int numericRating) {
        this.numericRating = numericRating;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Date getPublishedDate() {
        return publishedDate;
    }

    public void setPublishedDate(Date publishedDate) {
        this.publishedDate = publishedDate;
    }

    public User getReviewingUser() {
        return reviewingUser;
    }

    public void setReviewingUser(User reviewingUser) {
        this.reviewingUser = reviewingUser;
    }
}
