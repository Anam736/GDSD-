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
        "Bahnhofstraße 16, 36037 Fulda",
        "Universitätsplatz 1, 36037 Fulda",
        "Domplatz 1, 36037 Fulda",
        "Pauluspromenade 2, 36037 Fulda",
        "Mittelstraße 2-4, 36037 Fulda",
        "Karl-Storch-Straße 2, 36041 Fulda",
        "Magdeburger Straße 10, 36041 Fulda",
        "Washingtonallee 5, 36041 Fulda",
        "Frankfurter Straße 20, 36043 Fulda",
        "Kreuzbergstraße 42b, 36043 Fulda",
        "Propsteihof 3, 36100 Petersberg",
        "Schulstraße 8, 36100 Petersberg",
        "Am Florentor 13, 36043 Fulda",
        "Am Jagdstein 17, 36043 Fulda",
        "An der Mauer 43, 36093 Künzell",
        "Am Zollhaus 39, 36093 Künzell",
        "An Sankt Johann 45, 36100 Petersberg",
        "An Sankt Peter 47, 36100 Petersberg",
        "Am Seeseberg 37, 36100 Petersberg",
        "Hauptstraße 15, 36124 Eichenzell",
        "Schlossstraße 8, 36132 Eiterfeld",
        "Kirchstraße 12, 36148 Kalbach",
        "Marktplatz 5, 36151 Burghaun",
        "Burgstraße 9, 36157 Ebersburg",
        "Lindenstraße 6, 36160 Dipperz",
        "Rhönstraße 18, 36163 Poppenhausen",
        "Wiesenweg 7, 36167 Nüsttal",
        "Brückenstraße 3, 36169 Rasdorf",
        "Ringstraße 22, 36179 Bebra",
        "Bahnhofstraße 5, 36199 Rotenburg an der Fulda",
        "Gartenstraße 10, 36145 Hofbieber",
        "Bergstraße 14, 36142 Tann (Rhön)",
        "Schulweg 4, 36103 Flieden",
        "Hauptstraße 30, 36137 Großenlüder",
        "Lauterbacher Straße 50, 36166 Haunetal",
        "Ringstraße 8, 36154 Hosenfeld",
        "Friedhofsweg 11, 36136 Eiterfeld",
        "Kirchgasse 2, 36119 Neuhof",
        "Bahnhofstraße 8, 36110 Schlitz",
        "Schloßstraße 1, 36199 Rotenburg an der Fulda"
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