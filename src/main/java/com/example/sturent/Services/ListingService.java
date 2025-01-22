package com.example.sturent.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.sturent.Entities.Listing;
import com.example.sturent.Repositories.ListingRepository;
import com.example.sturent.Specifications.ListingSpecification;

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

    public List<Listing> findAllByLandlordUsername(String username) {
        return listingRepository.findAllByLandlordUsername(username);
    }

    public Optional<Listing> findListingById(Long id) {
        return listingRepository.findById(id);
    }

    public void deleteListing(Listing listing) {
        listingRepository.delete(listing);
    }

    public List<Listing> searchListings(String text, Float minPrice, Float maxPrice, Boolean available, Float size, Float distance, Boolean furnished) {
        Specification<Listing> spec = Specification.where(null);

        if (text != null && !text.isEmpty()) {
            spec = spec.and(ListingSpecification.containsAttributesLike(text));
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
        if (size != null) {
            spec = spec.and(ListingSpecification.hasSizeGreaterThanOrEqualTo(size));
        }
        if (distance != null) {
            spec = spec.and(ListingSpecification.hasDistanceLessThanOrEqualTo(distance));
        }
        if (furnished != null) {
            spec = spec.and(ListingSpecification.isFurnished(furnished));
        }
        spec = spec.and(ListingSpecification.isApproved());
        return listingRepository.findAll(spec);
    }

    public List<Listing> getPendingListings() {
        return listingRepository.findByApprovedFalse();
    }

    public List<Listing> getApprovedListings() {
        return listingRepository.findByApprovedTrue();
    }

}
