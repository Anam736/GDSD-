package com.example.sturent.Specifications;

import org.springframework.data.jpa.domain.Specification;

import com.example.sturent.Entities.Listing;

public class ListingSpecification {

    public static Specification<Listing> hasTitleLike(String title) {
        return (root, query, criteriaBuilder) ->
                criteriaBuilder.like(criteriaBuilder.lower(root.get("title")), "%" + title.toLowerCase() + "%");
    }

    public static Specification<Listing> hasPriceGreaterThanOrEqualTo(Double minPrice) {
        return (root, query, criteriaBuilder) ->
                criteriaBuilder.greaterThanOrEqualTo(root.get("price"), minPrice);
    }

    public static Specification<Listing> hasPriceLessThanOrEqualTo(Double maxPrice) {
        return (root, query, criteriaBuilder) ->
                criteriaBuilder.lessThanOrEqualTo(root.get("price"), maxPrice);
    }

    public static Specification<Listing> isAvailable(Boolean available) {
        return (root, query, criteriaBuilder) ->
                criteriaBuilder.equal(root.get("available"), available);
    }
}
