package com.example.sturent.Controller;

import org.apache.catalina.connector.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.sturent.Entities.Listing;
import com.example.sturent.Entities.Media;
import com.example.sturent.Repositories.ListingRepository;
import com.example.sturent.Services.ListingService;
import com.example.sturent.Services.MediaService;

import java.util.*;

@RestController
@RequestMapping("/api/listings")
public class ListingController {

    @Autowired
    private MediaService mediaService;

    @Autowired
    private ListingService listingService;


    @PostMapping
    public ResponseEntity<?> createListing(@RequestBody Listing listing) {
        try {
            Set<Media> processedMedia = new HashSet<>();
            if (listing.getMedia() != null) {
                for (Media media : listing.getMedia()) {
                    Media fullMedia = mediaService.getMediaById(media.getId());
                    if (fullMedia != null) {
                        processedMedia.add(fullMedia);
                    } else {
                        return ResponseEntity.badRequest().body("Media with ID " + media.getId() + " not found.");
                    }
                }
            }

            listing.setMedia(processedMedia);
            listing.setPublishedDate(new Date());
            Listing savedListing = listingService.saveListing(listing);
            return ResponseEntity.ok(savedListing);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error creating listing: " + e.getMessage());
        }
    }

    @PostMapping("/approve")
    public ResponseEntity<?> approveListing(@RequestParam(value = "listingID") Long id) {
        Optional<Listing> oListing = listingService.findListingById(id);
        if(!oListing.isPresent()){
            return ResponseEntity.status(500).body("Error approving listing: Listing ID not found.");
        }
        Listing listing = oListing.get();
        listing.setApproved(true);
        listingService.saveListing(listing);
        return ResponseEntity.ok(listing);
    }

    @PostMapping("reject")
    public ResponseEntity<?> rejectListing(@RequestParam(value = "listingID") Long id) {
        Optional<Listing> oListing = listingService.findListingById(id);
        if(!oListing.isPresent()){
            return ResponseEntity.status(500).body("Error rejecting listing: Listing ID not found.");
        }
        Listing listing = oListing.get();
        //delete for now, future -> landlord gets notification
        listingService.deleteListing(listing);
        return ResponseEntity.ok(listing);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteListing(@PathVariable Long id) {
        try {
            Optional<Listing> optionalListing = listingService.findListingById(id);
            if (optionalListing.isPresent()) {
                Listing listing = optionalListing.get();

                if (listing.getMedia() != null) {
                    for (Media media : listing.getMedia()) {
                        mediaService.deleteMedia(media.getId());
                    }
                }

                listingService.deleteListing(listing);
                return ResponseEntity.ok("Listing deleted successfully.");
            } else {
                return ResponseEntity.status(404).body("Listing not found.");
            }
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error deleting listing: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<Listing>> getAllListings() {
        List<Listing> listings = listingService.findAllListings();
        return ResponseEntity.ok(listings);
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchListings(
            @RequestParam(value = "text", required = false) String text,
            @RequestParam(value = "minPrice", required = false) Float minPrice,
            @RequestParam(value = "maxPrice", required = false) Float maxPrice,
            @RequestParam(value = "available", required = false) Boolean available,
            @RequestParam(value = "size", required = false) Float size,
            @RequestParam(value = "distance",  required = false) Float distance,
            @RequestParam(value = "furnished", required = false) Boolean furnished) {
        try {
            List<Listing> listings = listingService.searchListings(text, minPrice, maxPrice, available, size, distance, furnished);
            return ResponseEntity.ok(listings);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error searching for listings: " + e.getMessage());
        }
    }

    @GetMapping("/pending")
    public ResponseEntity<List<Listing>> getPendingListings() {
        return ResponseEntity.ok(listingService.getPendingListings());
    }

    @GetMapping("/getLandlordListings")
    public ResponseEntity<?> getLandlordListings(@RequestParam String username) {
        try {
            List<Listing> listings = listingService.findAllByLandlordUsername(username);
            return ResponseEntity.ok(listings);
        } catch(Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error getting listing: " + e.getMessage());
        }
    }

}
