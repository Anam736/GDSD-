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
            boolean isFloat;
            for (String attribute : attributeNames) {
                if (attribute.equals("title") || attribute.equals("subtitle") || attribute.equals("description") 
                || attribute.equals("landlordUsername") || attribute.equals("furtherFeatures") || attribute.equals("typeHeating")
                || attribute.equals("address")) {
                    for (String keyword : keywords) {
                        Predicate predicate = criteriaBuilder.like(
                            criteriaBuilder.lower(root.get(attribute)),
                            "%" + keyword.toLowerCase() + "%"
                        );
                        predicates.add(predicate);
                    }
                } else if (attribute.equals("price") || attribute.equals("size") || attribute.equals("distance")) {
                    for (String keyword : keywords) {
                        isFloat = keyword.matches("[-+]?[0-9]*\\.?[0-9]+");
                        if (isFloat == true) {
                            Predicate predicate = criteriaBuilder.equal(root.get(attribute), Float.parseFloat(keyword));
                            predicates.add(predicate);
                        }
                    }
                } else if (attribute.equals("buildYear") || attribute.equals("numberRooms")) {
                    for (String keyword : keywords) {
                        isFloat = keyword.matches("[-+]?[0-9]+");
                        if (isFloat == true) {
                            Predicate predicate = criteriaBuilder.equal(root.get(attribute), Integer.parseInt(keyword));
                            predicates.add(predicate);
                        }
                    }
                } else if (attribute.equals("available")){
                    for (String keyword : keywords) {
                        if (keyword.equalsIgnoreCase("available")) {
                            Predicate predicate = criteriaBuilder.equal(root.get(attribute), true);
                            predicates.add(predicate);
                        }
                        if (keyword.equalsIgnoreCase("unavailable")) {
                            Predicate predicate = criteriaBuilder.equal(root.get(attribute), false);
                            predicates.add(predicate);
                        }
                    }
                } else if (attribute.equals("furnished")){
                    for (String keyword : keywords) {
                        if (keyword.equalsIgnoreCase("furnished")) {
                            Predicate predicate = criteriaBuilder.equal(root.get(attribute), true);
                            predicates.add(predicate);
                        }
                        if (keyword.equalsIgnoreCase("unfurnished")) {
                            Predicate predicate = criteriaBuilder.equal(root.get(attribute), false);
                            predicates.add(predicate);
                        }
                    }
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

    public static Specification<Listing> isApproved() {
        return (root, query, criteriaBuilder) -> criteriaBuilder.equal(root.get("approved"), true);
    }
}
