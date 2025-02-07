package com.example.sturent.Repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.sturent.Entities.Review;

public interface ReviewRepository extends JpaRepository<Review, Long> {
}
