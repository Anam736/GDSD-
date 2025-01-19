package com.example.sturent.Repositories;


import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import com.example.sturent.Entities.Listing;

import java.util.List;

public interface ListingRepository extends JpaRepository<Listing, Long>, JpaSpecificationExecutor<Listing> {
    List<Listing> findByTitleContainingIgnoreCase(String title);
    List<Listing> findByApprovedFalse();
    List<Listing> findByApprovedTrue();
    List<Listing> findAllByLandlordUsername(String landlordUsername);
}
