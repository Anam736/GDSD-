package com.example.sturent.Repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.sturent.Entities.Media;

@Repository
public interface MediaRepository extends JpaRepository<Media, Long> {
}
