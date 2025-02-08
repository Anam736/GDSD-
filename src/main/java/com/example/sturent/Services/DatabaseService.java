package com.example.sturent.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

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

    private String[] addresses = {
        "Abtstor 1, 36037 Fulda", "Adam-Trabert-Straße 5, 36037 Fulda", "Ahornweg 12, 36037 Fulda",
        "Am Alten Schlachthof 3, 36037 Fulda", "Bahnhofstraße 10, 36037 Fulda", "Friedrichstraße 8, 36037 Fulda",
        "Gerbergasse 4, 36037 Fulda", "Karlstraße 6, 36037 Fulda", "Marktstraße 2, 36037 Fulda",
        "Mittelstraße 7, 36037 Fulda", "Nikolausstraße 9, 36037 Fulda", "Ohmstraße 11, 36037 Fulda",
        "Rosengasse 5, 36037 Fulda", "Schulstraße 3, 36037 Fulda", "Wilhelmstraße 14, 36037 Fulda",
        "Adalbert-Stifter-Straße 7, 36043 Fulda", "Aeneas-Hertzig-Straße 2, 36043 Fulda", "Altenmühle 6, 36043 Fulda",
        "Altvaterstraße 8, 36043 Fulda", "Am Brückenacker 4, 36043 Fulda", "Am Eichwald 9, 36043 Fulda",
        "Am Engelbach 1, 36043 Fulda", "Am Florentor 13, 36043 Fulda", "Am Hirtsrain 15, 36043 Fulda",
        "Am Jagdstein 17, 36043 Fulda", "Am Kaisersacker 19, 36043 Fulda", "Am Kalkbruch 21, 36043 Fulda",
        "Am Kapellenrain 23, 36043 Fulda", "Am Kleegarten 25, 36043 Fulda", "Am Kreuzacker 27, 36043 Fulda",
        "Am Langen Acker 29, 36043 Fulda", "Am Rain 31, 36043 Fulda", "Am Rhönbad 33, 36043 Fulda",
        "Am Röhlingsberg 35, 36043 Fulda", "Am Seeseberg 37, 36043 Fulda", "Am Zollhaus 39, 36043 Fulda",
        "An der Bergwiese 41, 36043 Fulda", "An der Mauer 43, 36043 Fulda", "An Sankt Johann 45, 36043 Fulda",
        "An Sankt Peter 47, 36043 Fulda"
    };

    public void resetDatabase() {

        userRepository.deleteAll();
        jdbcTemplate.execute("ALTER TABLE user AUTO_INCREMENT = 1");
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

        mediaRepository.deleteAll();
        jdbcTemplate.execute("ALTER TABLE media AUTO_INCREMENT = 1");
        Media[] medias = new Media[80];
        for(int i = 0; i < 80; i++) {
            Media media = new Media("ExamplePicture", "pictures/exampleBuilding.jpg", MediaType.IMAGE);
            media = mediaRepository.save(media);
            medias[i] = media;
        }

        listingRepository.deleteAll();
        jdbcTemplate.execute("ALTER TABLE listing AUTO_INCREMENT = 1");
        Listing[] listings = new Listing[40];
        for(int i = 0; i < 40; i++) {
            Listing listing = new Listing("Demo Listing " + i, "Demo Listing", "This is just a demo listing", 
            50.0f*i, i%10!=0, i%10!=0, 100.0f, 10.0f, i%2==0, users[5+(i%4)].getUsername(), 2000+(i%20), 
            "None", 3, "Central heating", new Date(2025-1900, 1-1, 1), "");
            Set<Media> listingMedia = new HashSet<Media>();
            listingMedia.add(medias[i]);
            listingMedia.add(medias[40+i]);
            listing.setMedia(listingMedia);
            listing = listingRepository.save(listing);
            listings[i] = listing;
        }
        for (int i = 0; i < listings.length; i++) {
            listings[i].setAddress(addresses[i]);
        }

        reportRepository.deleteAll();
        jdbcTemplate.execute("ALTER TABLE report AUTO_INCREMENT = 1");
        Report[] reports = new Report[10];
        for(int i = 0; i < 10; i++) {
            Report report = new Report("This is a demo report", "Harrassment", i%5==0? "closed":"open");
            report = reportRepository.save(report);
            reports[i] = report;
        }

        reviewRepository.deleteAll(); 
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