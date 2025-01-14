package com.example.sturent.Entities;

import java.util.Date;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username;
    private String firstName;
    private String lastName;
    private String password;
    private String email;
    private String userType;
    private int unreadMessages;
    private Date doB;
    private String gender;
    private Long contactNumber;
    private String studyProgram;
    private int semester;
    private int matNr;
    private String roomType;
    private String budget;
    private Boolean smoking;
    private String pets;
    private String roomateGender;


    // Standardkonstruktor
    public User() {}

    // Konstruktor mit Parametern
    public User(String username, String firstName, String lastName, String password, String email, String userType, int unreadMessages) {
        this.username = username;
        this.firstName = firstName;
        this.lastName = lastName;
        this.password = password;
        this.email = email;
        this.userType = userType;
        this.unreadMessages = unreadMessages;
    }

    // Getter und Setter

    public Long getId() {
        return id;
    }

    // Setter für ID (optional, je nach Anforderung)
    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getUserType(){
        return userType;
    }

    public void setUserType(String userType) {
        this.userType =  userType;
    }

    public int getUnreadMessages() {
        return unreadMessages;
    }

    public void setUnreadMessages(int unreadMessages) {
        this.unreadMessages = unreadMessages;
    }
}
