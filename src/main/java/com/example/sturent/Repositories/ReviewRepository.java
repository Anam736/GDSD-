package com.example.sturent.Repositories;
import java.util.Optional;
import com.example.sturent.Entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.sturent.Entities.Review;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    Optional<Review> findByReviewingUser(User user); // ✅ Check if user already reviewed

}
