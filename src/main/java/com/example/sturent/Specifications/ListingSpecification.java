package com.example.sturent.Specifications;

import org.springframework.data.jpa.domain.Specification;

import com.example.sturent.Entities.Listing;

import jakarta.persistence.criteria.Predicate;
import java.util.ArrayList;

public class ListingSpecification {

    static String[] attributeNames = {"title", "subtitle", "description", "price", "available", "size", "distance", "furnished"};

    //filter all listings that contain any fields with any words of  the search  text
    public static Specification<Listing> containsAttributesLike(String text) {
        return (root, query, criteriaBuilder) -> {
            String[] keywords = text.split("\\s+");
            ArrayList<Predicate> predicates = new ArrayList<>();
            for(String attribute : attributeNames) {
                for(int i = 0; i < keywords.length; i++) {
                    Predicate predicate = criteriaBuilder.like(criteriaBuilder.lower(root.get(attribute)), "%" + keywords[i].toLowerCase() + "%");
                    predicates.add(predicate);
                }
            }
            return criteriaBuilder.or(predicates.toArray(new Predicate[0]));
        };
    }

    public static Specification<Listing> hasPriceGreaterThanOrEqualTo(Float minPrice) {
        return (root, query, criteriaBuilder) ->
                criteriaBuilder.greaterThanOrEqualTo(root.get("price"), minPrice);
    }

    public static Specification<Listing> hasPriceLessThanOrEqualTo(Float maxPrice) {
        return (root, query, criteriaBuilder) ->
                criteriaBuilder.lessThanOrEqualTo(root.get("price"), maxPrice);
    }

    public static Specification<Listing> isAvailable(Boolean available) {
        return (root, query, criteriaBuilder) ->
                criteriaBuilder.equal(root.get("available"), available);
    }

    public static Specification<Listing> hasSizeGreaterThanOrEqualTo(Float size){
        return (root, query, criteriaBuilder) -> criteriaBuilder.greaterThanOrEqualTo(root.get("size"), size);
    }

    public static Specification<Listing> hasDistanceLessThanOrEqualTo(Float distance){
        return (root, query, criteriaBuilder) -> criteriaBuilder.lessThanOrEqualTo(root.get("distance"), distance);
    }

    public static Specification<Listing> isFurnished(Boolean furnished) {
        return (root, query, criteriaBuilder) -> criteriaBuilder.equal(root.get("furnished"), furnished);
    }
}
