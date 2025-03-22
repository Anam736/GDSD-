package com.example.sturent.Entities;

import jakarta.persistence.*;
import java.util.Date;
import java.util.Set;

@Entity
public class Listing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long listingID;

    @Column(nullable = false)
    private String title;

    private String subtitle;

    @Column(columnDefinition = "TEXT")
    private String description;

    private Float price;

    private Boolean available;

    private Boolean approved;
    
    private Float size;

    private Float distance;

    private Boolean furnished;

    private String landlordUsername;
  
    private int buildYear;

    private String furtherFeatures;

    private int numberRooms;

    private String typeHeating;

    private String address;

    @Column(name = "latitude")
    private Float lat;

    @Column(name = "longitude")
    private Float lon;

    @Temporal(TemporalType.DATE)
    private Date publishedDate;

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "listing_id")
    private Set<Media> media;

    public Listing() {
        
    }

    public Listing(String title, String subtitle, String description, Float price, Boolean available, Boolean approved,
                   Float size, Float distance, Boolean furnished, String landlordUsername, int buildYear, 
                   String furtherFeatures, int numberRooms, String typeHeating, Date publishedDate, String address, float lat, float lon) {
        this.title = title;
        this.subtitle = subtitle;
        this.description = description;
        this.price = price;
        this.available = available;
        this.approved = approved;
        this.size = size;
        this.distance = distance;
        this.furnished = furnished;
        this.landlordUsername = landlordUsername;
        this.buildYear = buildYear;
        this.furtherFeatures = furtherFeatures;
        this.numberRooms = numberRooms;
        this.typeHeating = typeHeating;
        this.publishedDate = publishedDate;
        this.address = address;
        this.lat = lat;
        this.lon = lon;
    }


    public Long getListingID() {
        return listingID;
    }

    public void setListingID(Long listingID) {
        this.listingID = listingID;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getSubtitle() {
        return subtitle;
    }

    public void setSubtitle(String subtitle) {
        this.subtitle = subtitle;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Float getPrice() {
        return price;
    }

    public void setPrice(Float price) {
        this.price = price;
    }

    public Boolean getAvailable() {
        return available;
    }

    public void setAvailable(Boolean available) {
        this.available = available;
    }

    public Boolean getApproved(){
        return approved;
    }

    public void setApproved(Boolean approved)  {
        this.approved = approved;
    }
    
    public Float getSize() {
        return size;
    }

    public void setSize(Float size) {
        this.size = size;
    }

    public Float getDistance() {
        return distance;
    }

    public void setDistance(Float distance) {
        this.distance = distance;
    }

    public Boolean getFurnished() {
        return furnished;
    }

    public void setFurnished(Boolean furnished) {
        this.furnished = furnished;
    }

    public String getLandlordUsername() {
        return landlordUsername;
    }

    public void setLandlordUsername(String landlordUsername) {
        this.landlordUsername = landlordUsername;
    }

    public Date getPublishedDate() {
        return publishedDate;
    }

    public void setPublishedDate(Date publishedDate) {
        this.publishedDate = publishedDate;
    }

    public Set<Media> getMedia() {
        return media;
    }

    public void setMedia(Set<Media> media) {
        this.media = media;
    }

    public int getBuildYear() {
        return buildYear;
    }

    public void setBuildYear(int buildYear) {
        this.buildYear = buildYear;
    }
    
    public String getFurtherFeatures() {
        return furtherFeatures;
    }

    public void setFurtherFeatures(String furtherFeatures) {
        this.furtherFeatures = furtherFeatures;
    }

    public int getNumberRooms() {
        return numberRooms;
    }

    public void setNumberRooms(int numberRooms) {
        this.numberRooms = numberRooms;
    }

    public String getTypeHeating() {
        return typeHeating;
    }

    public void setTypeHeating(String typeHeating) {
        this.typeHeating = typeHeating;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public float getLat() {
        return lat;
    }

    public void setLat(float lat) {
        this.lat = lat;
    }

    public float getLon() {
        return lon;
    }

    public void setLon(float lon) {
        this.lon = lon;
    }
}
