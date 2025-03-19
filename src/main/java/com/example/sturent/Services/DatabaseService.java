package com.example.sturent.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

import com.example.sturent.Entities.Listing;
import com.example.sturent.Entities.Media;
import com.example.sturent.Entities.MediaType;
import com.example.sturent.Entities.Report;
import com.example.sturent.Entities.Review;
import com.example.sturent.Entities.User;
import com.example.sturent.Repositories.ListingRepository;
import com.example.sturent.Repositories.MediaRepository;
import com.example.sturent.Repositories.ReportRepository;
import com.example.sturent.Repositories.ReviewRepository;
import com.example.sturent.Repositories.UserRepository;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.*;

@Service
public class DatabaseService {

    @PersistenceContext
    private EntityManager entityManager;

    @Autowired
    private MediaRepository  mediaRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ListingRepository listingRepository;

    @Autowired
    private ReportRepository reportRepository;

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    JdbcTemplate jdbcTemplate;

    @Transactional
    public void resetDatabase() {
        entityManager.createNativeQuery("DROP TABLE IF EXISTS media;").executeUpdate();
        entityManager.createNativeQuery("DROP TABLE IF EXISTS report;").executeUpdate();
        entityManager.createNativeQuery("DROP TABLE IF EXISTS review;").executeUpdate();
        entityManager.createNativeQuery("DROP TABLE IF EXISTS listing;").executeUpdate();
        entityManager.createNativeQuery("DROP TABLE IF EXISTS user;").executeUpdate();
    
        entityManager.createNativeQuery("""
            CREATE TABLE user (
                id BIGINT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(255) NOT NULL,
                first_name VARCHAR(255),
                last_name VARCHAR(255),
                password VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL,
                user_type VARCHAR(50),
                unread_messages INT,
                doB DATE,
                gender VARCHAR(50),
                contact_number VARCHAR(50),
                study_program VARCHAR(255),
                semester INT,
                mat_nr INT,
                room_type VARCHAR(50),
                budget VARCHAR(50),
                smoking VARCHAR(50),
                pets VARCHAR(50),
                roomate_gender VARCHAR(50),
                banned BOOLEAN
            );
        """).executeUpdate();
    
        entityManager.createNativeQuery("""
            CREATE TABLE listing (
                listingID BIGINT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                subtitle VARCHAR(255),
                description TEXT,
                price FLOAT,
                available BOOLEAN,
                approved BOOLEAN,
                size FLOAT,
                distance FLOAT,
                furnished BOOLEAN,
                landlord_username VARCHAR(255),
                build_year INT,
                further_features TEXT,
                number_rooms INT,
                type_heating VARCHAR(255),
                published_date DATE
            );
        """).executeUpdate();
    
        entityManager.createNativeQuery("""
            CREATE TABLE media (
                id BIGINT AUTO_INCREMENT PRIMARY KEY,
                listing_id BIGINT,
                name VARCHAR(255),
                path VARCHAR(255),
                media_type VARCHAR(50),
                FOREIGN KEY (listing_id) REFERENCES listing(listingID) ON DELETE CASCADE
            );
        """).executeUpdate();
    
        entityManager.createNativeQuery("""
            CREATE TABLE report (
                id BIGINT AUTO_INCREMENT PRIMARY KEY,
                description TEXT,
                reason VARCHAR(255),
                status VARCHAR(50)
            );
        """).executeUpdate();
    
        entityManager.createNativeQuery("""
            CREATE TABLE review (
                id BIGINT AUTO_INCREMENT PRIMARY KEY,
                numeric_rating INT,
                description TEXT,
                title VARCHAR(255),
                published_date DATE
            );
        """).executeUpdate();

        User[] users = new User[9];
        for(int i = 0; i < 9; i++) {
            User user = new User("tmp", "Max", "Mustermann", generateSHA256Hash("DemoPassword!"),
            "example@informatik.hs-fulda.de", "tmp", 0, new Date(2025-1900, 1-1, 1), "Other", "0123456789", "Applied Computer Science",
            4, 123456789, "Single Apartment", "1000", "no", "None", "Dont care");
            users[i] = user;
        }
        users[0].setUsername("Admin");
        users[1].setUsername("Student1");
        users[2].setUsername("Student2");
        users[3].setUsername("Student3");
        users[4].setUsername("Student4");
        users[5].setUsername("Landlord1");
        users[6].setUsername("Landlord2");
        users[7].setUsername("Landlord3");
        users[8].setUsername("Landlord4");
        users[0].setUserType("admin");
        users[1].setUserType("student");
        users[2].setUserType("student");
        users[3].setUserType("student");
        users[4].setUserType("student");
        users[5].setUserType("landlord");
        users[6].setUserType("landlord");
        users[7].setUserType("landlord");
        users[8].setUserType("landlord");
        for(int i = 0; i < 9; i++) {
            users[i] = userRepository.save(users[i]);
        }

        jdbcTemplate.execute("ALTER TABLE media AUTO_INCREMENT = 1");
        Media[] medias = new Media[80];
        for(int i = 0; i < 80; i++) {
            Media media = new Media("ExamplePicture", "pictures/exampleBuilding.jpg", MediaType.IMAGE);
            media = mediaRepository.save(media);
            medias[i] = media;
        }

        jdbcTemplate.execute("ALTER TABLE listing AUTO_INCREMENT = 1");
        Listing[] listings = new Listing[40];
        for(int i = 0; i < 40; i++) {
            Listing listing = new Listing("Demo Listing " + i, "Demo Listing", "This is just a demo listing", 
            50.0f*i, i%10!=0, i%10!=0, 100.0f, 10.0f, i%2==0, users[5+(i%4)].getUsername(), 2000+(i%20), 
            "None", 3, "Central heating", new Date(2025-1900, 1-1, 1));
            Set<Media> listingMedia = new HashSet<Media>();
            listingMedia.add(medias[i]);
            listingMedia.add(medias[40+i]);
            listing.setMedia(listingMedia);
            listing = listingRepository.save(listing);
            listings[i] = listing;
        }

        jdbcTemplate.execute("ALTER TABLE report AUTO_INCREMENT = 1");
        Report[] reports = new Report[10];
        for(int i = 0; i < 10; i++) {
            Report report = new Report("This is a demo report", "Harrassment", i%5==0? "closed":"open");
            report = reportRepository.save(report);
            reports[i] = report;
        }

        jdbcTemplate.execute("ALTER TABLE review AUTO_INCREMENT = 1");
        Review[] reviews = new Review[8];
        for(int i = 0; i < 8; i++) {
            Review review = new Review(4, "This one did goot work",  "Good interactions", new Date(2025-1900, 1-1, 1));
            review = reviewRepository.save(review);
            reviews[i] = review;
        }
    }

    // Methode, um einen SHA-256-Hash zu generieren
    public String generateSHA256Hash(String input) {
        try {
            // Initialisiere die MessageDigest-Instanz mit SHA-256
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            
            // Konvertiere den Input in Bytes (UTF-8 ist Standard in Java)
            byte[] hashBytes = digest.digest(input.getBytes(StandardCharsets.UTF_8));
            
            // Konvertiere die Bytes in einen Hex-String
            StringBuilder hexString = new StringBuilder();
            for (byte b : hashBytes) {
                hexString.append(String.format("%02x", b));
            }

            // Rückgabe des Hashs als Hex-String
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("SHA-256 Algorithmus nicht gefunden", e);
        }
    }

}