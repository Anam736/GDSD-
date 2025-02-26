package com.example.sturent.Controller;

import org.apache.catalina.connector.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.sturent.Entities.Listing;
import com.example.sturent.Entities.Media;
import com.example.sturent.Entities.MediaType;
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

    //TODO: rework to make it less clunky (create Listingobject in frontend)
    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<?> createListing(
        @RequestParam("mainTitle") String mainTitle,
        @RequestParam("subTitle") String subTitle,
        @RequestParam("description") String description,
        @RequestParam("price") Float price,
        @RequestParam("isAvailable") String isAvailable,
        @RequestParam("roomSize") Float roomSize,
        @RequestParam("distance") Float distance,
        @RequestParam("isFurnished") String isFurnished,
        @RequestParam("buildYear") int buildYear,
        @RequestParam("furtherFeatures") String furtherFeatures,
        @RequestParam("numberRooms") int numberRooms,
        @RequestParam("typeHeating") String typeHeating,
        @RequestParam("files") MultipartFile[] files,
        @RequestParam("address") String address,
        @RequestParam("lat") float lat,
        @RequestParam("lon") float lon) {
        @RequestParam("username") String username) {
        try {
            Set<Media> medias = new HashSet<>();
            for(MultipartFile file : files) {
                Media media = mediaService.saveMedia(file, MediaType.IMAGE);
                medias.add(media);
            }
            Listing newListing = new Listing();
            newListing.setTitle(mainTitle);
            newListing.setSubtitle(subTitle);
            newListing.setDescription(description);
            newListing.setPrice(price);
            newListing.setApproved(false);
            Boolean available = isAvailable.equals("yes");
            newListing.setAvailable(available);
            newListing.setSize(roomSize);
            newListing.setDistance(distance);
            Boolean furnished = isFurnished.equals("yes");
            newListing.setFurnished(furnished);
            newListing.setBuildYear(buildYear);
            newListing.setFurtherFeatures(furtherFeatures);
            newListing.setNumberRooms(numberRooms);
            newListing.setTypeHeating(typeHeating);
            newListing.setMedia(medias);
            newListing.setAddress(address);
            newListing.setLat(lat);
            newListing.setLon(lon);
            newListing.setLandlordUsername(username);
            Listing createdListing = listingService.saveListing(newListing);
            return ResponseEntity.ok(createdListing);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error creating listing: " + e.getMessage());
        }
    }

    @PostMapping("/approve")
    public ResponseEntity<?> approveListing(@RequestParam(value = "listingID") Long id) {
        try {
            Optional<Listing> oListing = listingService.findListingById(id);
            if(!oListing.isPresent()){
                return ResponseEntity.status(404).body("Error approving listing: Listing ID not found.");
            }
            Listing listing = oListing.get();
            listing.setApproved(true);
            listingService.saveListing(listing);
            return ResponseEntity.ok(listing);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error approving listing: " + e.getMessage());
        }
    }

    @PostMapping("reject")
    public ResponseEntity<?> rejectListing(@RequestParam(value = "listingID") Long id) {
        try {
            Optional<Listing> oListing = listingService.findListingById(id);
            if(!oListing.isPresent()){
                return ResponseEntity.status(404).body("Error rejecting listing: Listing ID not found.");
            }
            Listing listing = oListing.get();
            //delete for now, future -> landlord gets notification
            listingService.deleteListing(listing);
            return ResponseEntity.ok(listing);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error rejecting listing: " + e.getMessage());
        }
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
        List<Listing> listings = listingService.getApprovedListings();
        return ResponseEntity.ok(listings);
    }

    @GetMapping("/getListing")
    public ResponseEntity<?> getListing(@RequestParam long id) {
        try {
            return ResponseEntity.ok(listingService.findListingById(id));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error trying to find listing: " + e.getMessage());
        }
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
            if(listings.isEmpty())
                return ResponseEntity.status(404).body("Error getting listings: No listings found for this user");
            return ResponseEntity.ok(listings);
        } catch(Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error getting listings: " + e.getMessage());
        }
    }

}
