package com.example.sturent.Entities;

import java.util.Date;
import java.util.HashSet;
import java.util.Set;
import jakarta.persistence.*;

import com.fasterxml.jackson.annotation.JsonFormat; 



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

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd") 
    @Temporal(TemporalType.DATE) 
    private Date doB;

    private String gender;
    private String contactNumber;
    private String studyProgram;
    private int semester;
    private int matNr;
    private String roomType;
    private String budget;
    private String smoking;
    private String pets;
    private String roomateGender;
    private Boolean banned;

    @OneToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    @JoinColumn(name = "user_id")
    private Set<Listing> favoriteListings;

    @OneToOne(mappedBy = "reviewingUser", cascade = CascadeType.ALL)
    private Review review;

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
        this.banned = false;
    }

    public User(String username, String firstName, String lastName, String password, String email, String userType,
                int unreadMessages, Date doB, String gender, String contactNumber, String studyProgram, int semester,
                int matNr, String roomType, String budget, String smoking, String pets, String roomateGender) {
        this.username = username;
        this.firstName = firstName;
        this.lastName = lastName;
        this.password = password;
        this.email = email;
        this.userType = userType;
        this.unreadMessages = unreadMessages;
        this.doB = doB;
        this.gender = gender;
        this.contactNumber = contactNumber;
        this.studyProgram = studyProgram;
        this.semester = semester;
        this.matNr = matNr;
        this.roomType = roomType;
        this.budget = budget;
        this.smoking = smoking;
        this.pets = pets;
        this.roomateGender = roomateGender;
        this.banned = false;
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

    public Date getDoB() {
        return doB;
    }

    public void setDoB(Date doB) {
        this.doB = doB;
    }
    
    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }
    
    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }
    
    public String getStudyProgram() {
        return studyProgram;
    }

    public void setStudyProgram(String studyProgram) {
        this.studyProgram = studyProgram;
    }
    
    public int getSemester() {
        return semester;
    }

    public void setSemester(int semester) {
        this.semester = semester;
    }
    
    public int getMatNr() {
        return matNr;
    }

    public void setMatNr(int matNr) {
        this.matNr = matNr;
    }
    
    public String setRoomtype() {
        return roomType;
    }

    public void setRoomType(String roomType) {
        this.roomType = roomType;
    }
    
    public String getBudget() {
        return budget;
    }

    public void setBudget(String budget) {
        this.budget = budget;
    }
    
    public String getSmoking() {
        return smoking;
    }

    public void setSmoking(String smoking) {
        this.smoking = smoking;
    }
    
    public String getPets() {
        return pets;
    }

    public void setPets(String pets) {
        this.pets = pets;
    }
    
    public String getRoomateGender() {
        return roomateGender;
    }

    public void setRoomateGender(String roomateGender) {
        this.roomateGender = roomateGender;
    }

    public Boolean getBanned() {
        return banned;
    }
    
    public void setBanned(Boolean banned) {
        this.banned = banned;
    }
  
    public Set<Listing> getFavoriteListings() {
        if (favoriteListings == null) {
            favoriteListings = new HashSet<>();
        }
        return favoriteListings;
    }

    public void setFavoriteListings(Set<Listing> favoriteListings) {
        this.favoriteListings = favoriteListings;
    }
}
