package com.example.sturent;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.sturent.Listing;
import com.example.sturent.ListingRepository;
import com.example.sturent.ListingSpecification;

import java.util.*;

@Service
public class ListingService {

    @Autowired
    private ListingRepository listingRepository;

    public Listing saveListing(Listing  listing) {
        return listingRepository.save(listing);
    }

    public List<Listing> findAllListings() {
        return listingRepository.findAll();
    }

    public Optional<Listing> findListingById(Long id) {
        return listingRepository.findById(id);
    }

    public void deleteListing(Listing listing) {
        listingRepository.delete(listing);
    }

    public List<Listing> searchListings(String title, Double minPrice, Double maxPrice, Boolean available) {
        Specification<Listing> spec = Specification.where(null);

        if (title != null && !title.isEmpty()) {
            spec = spec.and(ListingSpecification.hasTitleLike(title));
        }

        if (minPrice != null) {
            spec = spec.and(ListingSpecification.hasPriceGreaterThanOrEqualTo(minPrice));
        }

        if (maxPrice != null) {
            spec = spec.and(ListingSpecification.hasPriceLessThanOrEqualTo(maxPrice));
        }

        if (available != null) {
            spec = spec.and(ListingSpecification.isAvailable(available));
        }

        return listingRepository.findAll(spec);
    }

    public List<Listing> getPendingListings() {
        return listingRepository.findByApprovedFalse();
    }

}
