package com.example.sturent;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/listings")
public class ListingController {

    @Autowired
    private ListingRepository listingRepository;

    @Autowired
    private ImageService imageService;

    @PostMapping
    public ResponseEntity<?> createListing(@RequestBody Listing listing) {
        try {
            Set<Image> processedImages = new HashSet<>();
            if (listing.getImages() != null) {
                for (Image img : listing.getImages()) {
                    Image fullImage = imageService.getImageById(img.getId());
                    if (fullImage != null) {
                        processedImages.add(fullImage);
                    } else {
                        return ResponseEntity.badRequest().body("Image with ID " + img.getId() + " not found.");
                    }
                }
            }

            listing.setImages(processedImages);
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

                if (listing.getImages() != null) {
                    for (Image image : listing.getImages()) {
                        imageService.deleteImage(image.getId());
                    }
                }

                listingRepository.delete(listing);
                return ResponseEntity.ok("Listing deleted succesfully.");
            } else {
                return ResponseEntity.status(404).body("Listing not found.");
            }
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error deleting listing: " + e.getMessage());
        }
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchListings(@RequestParam("title") String title) {
        try {
            List<Listing> listings = listingRepository.findByTitleContainingIgnoreCase(title);
            return ResponseEntity.ok(listings);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error searching for listing: " + e.getMessage());
        }
    }


}
