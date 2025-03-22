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
    float[] latitudes = {
        50.55326315000001f, 50.5521274f, 50.5540585f, 50.5555427f, 
        50.551147f, 50.53615155f, 50.55137065f, 50.5514647f, 
        50.5403678f, 50.538814099999996f, 50.55952145f, 50.595237f, 
        50.55073715f, 50.5508535f, 50.530165f, 50.5128401f, 
        50.5532205f, 50.5546212f, 50.569071949999994f, 50.496625f, 
        50.7647556f, 50.4223438f, 50.697452f, 50.48508905f, 
        50.5441548f, 50.486781300000004f, 50.63498175f, 50.7120413f, 
        50.95532015f, 50.9926267f, 50.582225699999995f, 50.6432162f, 
        50.4067483f, 50.5913434f, 50.7667f, 50.4889406f, 
        50.765934099999996f, 50.4551247f, 50.67474625f, 51.018118f
    };
    float[] longitudes = {
        9.68160350786236f, 9.678510017152583f, 9.671874835709485f, 9.6738886f, 
        9.675986404704034f, 9.6751319f, 9.592564140410799f, 9.661943319008238f, 
        9.676090696143618f, 9.69730349409791f, 9.713268884607544f, 9.738661124517787f, 
        9.694509249999996f, 9.696337699999997f, 9.682202f, 9.716960491020425f, 
        9.710939f, 9.705428880592105f, 9.704211320783962f, 9.6799555f, 
        9.796657145106016f, 9.641910285371804f, 9.728324044299924f, 9.798926742366465f, 
        9.801493390077212f, 9.872038806765554f, 9.814377528544355f, 9.8854058f, 
        9.808039757202675f, 9.770312150000002f, 9.781968390988368f, 10.031590199999998f, 
        9.5791691f, 9.50367994137911f, 9.6667f, 9.47168035f, 
        9.7968135422121f, 9.6138064f, 9.5629351f, 9.7487639f
    };
    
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
                published_date DATE,
                address VARCHAR(255),
                lon FLOAT,
                lat FLOAT 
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
                user_id BIGINT,
                numeric_rating INT,
                description TEXT,
                title VARCHAR(255),
                published_date DATE,
                FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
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
                                        
        Media[] medias = new Media[80];
        for(int i = 0; i < 80; i++) {
            Media media = new Media("ExamplePicture", "pictures/exampleBuilding.jpg", MediaType.IMAGE);
            media = mediaRepository.save(media);
            medias[i] = media;
        }

        Listing[] listings = new Listing[40];
        for(int i = 0; i < 40; i++) {
            Listing listing = new Listing("Demo Listing " + i, "Demo Listing", "This is just a demo listing", 
            50.0f*i, i%10!=0, i%10!=0, 100.0f, 10.0f, i%2==0, users[5+(i%4)].getUsername(), 2000+(i%20), 
            "None", 3, "Central heating", new Date(2025-1900, 1-1, 1), "", 0.0f, 0.0f);
            Set<Media> listingMedia = new HashSet<Media>();
            listingMedia.add(medias[i]);
            listingMedia.add(medias[40+i]);
            listing.setMedia(listingMedia);
            listing = listingRepository.save(listing);
            listings[i] = listing;
        }
        for (int i = 0; i < listings.length; i++) {
            listings[i].setAddress(addresses[i]);
            listings[i].setLat(latitudes[i]);
            listings[i].setLon(longitudes[i]);
        }

        Report[] reports = new Report[10];
        for(int i = 0; i < 10; i++) {
            Report report = new Report("This is a demo report", "Harrassment", i%5==0? "closed":"open");
            report = reportRepository.save(report);
            reports[i] = report;
        }

        Review[] reviews = new Review[8];
        for(int i = 0; i < 8; i++) {
            Review review = new Review(4, "This one did good work",  "Good interactions", new Date(2025-1900, 1-1, 1), users[i+1]);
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