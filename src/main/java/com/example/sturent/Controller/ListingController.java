package com.example.sturent.Controller;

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
    private ListingRepository listingRepository;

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

            Listing savedListing = listingRepository.save(listing);
            return ResponseEntity.ok(savedListing);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error creating listing: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<Listing>> getAllListings() {
        List<Listing> listings = listingRepository.findAll();
        return ResponseEntity.ok(listings);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteListing(@PathVariable Long id) {
        try {
            Optional<Listing> optionalListing = listingRepository.findById(id);
            if (optionalListing.isPresent()) {
                Listing listing = optionalListing.get();

                if (listing.getMedia() != null) {
                    for (Media media : listing.getMedia()) {
                        mediaService.deleteMedia(media.getId());
                    }
                }

                listingRepository.delete(listing);
                return ResponseEntity.ok("Listing deleted successfully.");
            } else {
                return ResponseEntity.status(404).body("Listing not found.");
            }
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error deleting listing: " + e.getMessage());
        }
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchListings(
            @RequestParam(value = "title", required = false) String title,
            @RequestParam(value = "minPrice", required = false) Double minPrice,
            @RequestParam(value = "maxPrice", required = false) Double maxPrice,
            @RequestParam(value = "available", required = false) Boolean available) {
        try {
            List<Listing> listings = listingService.searchListings(title, minPrice, maxPrice, available);
            return ResponseEntity.ok(listings);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error searching for listings: " + e.getMessage());
        }
    }

}
