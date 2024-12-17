package com.example.sturent.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.sturent.Entities.Listing;
import com.example.sturent.Repositories.ListingRepository;
import com.example.sturent.Specifications.ListingSpecification;

import java.util.List;

@Service
public class ListingService {

    @Autowired
    private ListingRepository listingRepository;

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

}
