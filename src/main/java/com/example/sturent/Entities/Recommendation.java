package com.example.sturent.Entities;
import java.util.List;
import java.util.Map;

public class Recommendation {
    private Long listingID;
    private String title;
    private String address;
    private Float price;
    private Float size;
    private Boolean furnished;
    private int numberRooms;
    private Float distance;
    private String reason; 
    private List<String> similarAttributes;
    private Map<String, Integer> attributeScores;

    public Recommendation(Long listingID, String title, String address, Float price, Float size,
                          Boolean furnished, int numberRooms, Float distance, String reason, List<String> similarAttributes, Map<String, Integer> attributeScores) {
        this.listingID = listingID;
        this.title = title;
        this.address = address;
        this.price = price;
        this.size = size;
        this.furnished = furnished;
        this.numberRooms = numberRooms;
        this.distance = distance;
        this.reason = reason;
        this.similarAttributes = similarAttributes;
        this.attributeScores = attributeScores;

    }

    // Getters and Setters
    public Long getListingID() { return listingID; }
    public void setListingID(Long listingID) { this.listingID = listingID; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public Float getPrice() { return price; }
    public void setPrice(Float price) { this.price = price; }

    public Float getSize() { return size; }
    public void setSize(Float size) { this.size = size; }

    public Boolean getFurnished() { return furnished; }
    public void setFurnished(Boolean furnished) { this.furnished = furnished; }

    public int getNumberRooms() { return numberRooms; }
    public void setNumberRooms(int numberRooms) { this.numberRooms = numberRooms; }

    public Float getDistance() { return distance; }
    public void setDistance(Float distance) { this.distance = distance; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public List<String> getSimilarAttributes() { return similarAttributes; }
    public void setSimilarAttributes(List<String> similarAttributes) { this.similarAttributes = similarAttributes; }

    public Map<String, Integer> getAttributeScores() { return attributeScores; }
    public void setAttributeScores(Map<String, Integer> attributeScores) { this.attributeScores = attributeScores; }
}
