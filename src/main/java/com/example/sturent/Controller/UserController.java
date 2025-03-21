package com.example.sturent.Controller;

import org.apache.catalina.connector.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.HttpStatus;
import com.example.sturent.Repositories.UserRepository;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.example.sturent.Entities.User;
import com.example.sturent.Entities.Listing;
import com.example.sturent.Services.UserService;
import com.example.sturent.Services.ListingService;

import java.text.SimpleDateFormat;
import java.util.*;

@Controller
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private ListingService listingService;

    @PostMapping("/api/users/add")
    public ResponseEntity<Map<String, String>> addUser(@RequestBody User user) {

        userService.saveUser(user);

        String message = "User " + user.getUsername() + " successfully added!";
        Map<String, String> response = new HashMap<>();
        response.put("message", message);
        return ResponseEntity.ok(response);
    }

    @PostMapping(value = "/api/users/changeUserInfo", consumes = "multipart/form-data")
    public ResponseEntity<?> updateUserInfo(
            @RequestParam(value ="username") String username,
            @RequestParam(value ="lastName", required = false) String lastName,
            @RequestParam(value ="firstName", required = false) String firstName,
            @RequestParam(value ="dateOfBirth", required = false) String doB,
            @RequestParam(value ="gender", required = false) String gender,
            @RequestParam(value ="contactNumber", required = false) String contactNumber,
            @RequestParam(value ="email", required = false) String email,
            @RequestParam(value = "programOfStudy", required = false) String programOfStudy,
            @RequestParam(value = "semester", required = false) Integer semester,
            @RequestParam(value = "matriculationNumber", required = false) Integer matriculationNumber,
            @RequestParam(value = "preferredRoomType", required = false) String preferredRoomType,
            @RequestParam(value = "smokingPreference", required = false) String smokingPreference,
            @RequestParam(value = "pets", required = false) String pets,
            @RequestParam(value = "roommateGenderPreference", required = false) String roommateGenderPreference,
            @RequestParam(value = "budgetRange", required = false) String budgetRange) 
    {
        
        // Validate and process user data
        User user = new User();
        user.setUsername(username);
        if (lastName != null && !lastName.isEmpty()) {
            user.setLastName(lastName);
        }
    
        if (firstName != null && !firstName.isEmpty()) {
            user.setFirstName(firstName);
        }
    
        if (doB != null && !doB.isEmpty()) {
            try {
                SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
                Date parsedDate = dateFormat.parse(doB);
                user.setDoB(parsedDate);
            } catch (Exception e) {
                return ResponseEntity.badRequest().body("Invalid date format. Use 'yyyy-MM-dd'.");
            }
        }
    
        if (gender != null && !gender.isEmpty()) {
            user.setGender(gender);
        }
    
        if (contactNumber != null && !contactNumber.isEmpty()) {
            user.setContactNumber(contactNumber);
        }
    
        if (email != null && !email.isEmpty()) {
            user.setEmail(email);
        }
    
        if (programOfStudy != null && !programOfStudy.isEmpty()) {
            user.setStudyProgram(programOfStudy);
        }
    
        if (semester != null) {
            user.setSemester(semester);
        }
    
        if (matriculationNumber != null) {
            user.setMatNr(matriculationNumber);
        }
    
        if (preferredRoomType != null && !preferredRoomType.isEmpty()) {
            user.setRoomType(preferredRoomType);
        }
    
        if (smokingPreference != null && !smokingPreference.isEmpty()) {
            user.setSmoking(smokingPreference);
        }
    
        if (pets != null && !pets.isEmpty()) {
            user.setPets(pets);
        }
    
        if (roommateGenderPreference != null && !roommateGenderPreference.isEmpty()) {
            user.setRoomateGender(roommateGenderPreference);
        }
    
        if (budgetRange != null && !budgetRange.isEmpty()) {
            user.setBudget(budgetRange);
        }
    
        if (userService.checkUserNameExists(user.getUsername())) {
            User oUser = userService.findUserByUsername(username).get();
            user.setUserType(oUser.getUserType());
            user.setPassword(oUser.getPassword());
            user.setId(oUser.getId());
            userService.saveUser(user);
            return ResponseEntity.ok(user);
        }
    
        return ResponseEntity.status(500).body("User not found.");
    }

    @GetMapping("/api/users/all")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.findAllUsers();
        return ResponseEntity.ok(users);
    }

    @GetMapping("/api/users/get")
    public ResponseEntity<?> getUser(@RequestParam String username) {
        Optional<User> oUser = userService.findUserByUsername(username);
        if(oUser.isPresent()) {
            return ResponseEntity.ok(oUser.get());
        }
        return ResponseEntity.status(500).body("User  not found.");
    }

    @GetMapping("/api/users/search")
    public ResponseEntity<List<User>> searchUsers(@RequestParam String name) {
        List<User> users = userService.findUsersByName(name);
        return ResponseEntity.ok(users);
    }

    @GetMapping("/api/users/getFavorites")
    public ResponseEntity<?> getFavoriteListings(@RequestParam String username) {
        try {
            Optional<User> oUser = userService.findUserByUsername(username);
            if(!oUser.isPresent()) {
                return ResponseEntity.status(404).body("User not found.");
            }
            return ResponseEntity.ok(oUser.get().getFavoriteListings());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error getting favorites: " + e.getMessage());
        }
    }

    @PostMapping("/api/users/resetUnreadMessages")
    public ResponseEntity<?> resetUnreadMessages(@RequestParam String username) {
        boolean result = userService.resetUnreadMessages(username);

        if (result) {
            return ResponseEntity.ok(true);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found.");
        }
    }

    @PostMapping("/api/users/login")
    public ResponseEntity<String> loginUser(@RequestBody Map<String, Object> request) {
        String username = (String) request.get("username");
        String password = (String) request.get("password");
        if(userService.checkLogin(username, password)) {
            Optional<User> oUser = userService.findUserByUsername(username);
            if(oUser.isPresent()) {
                User user = oUser.get();
                if(user.getBanned()) {
                    return ResponseEntity.ok("BANNED! This account is banned.");
                }
                return ResponseEntity.ok(user.getUserType());
            }
        }                   
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found.");
    }

    @PostMapping("/api/users/registration")
    public ResponseEntity<Boolean> registerUser(@RequestBody Map<String, Object> request)
    {
        String username = (String) request.get("username");
        String password = (String) request.get("password");
        String email = (String) request.get("email");
        String userType = (String) request.get("userType");

        if(userService.checkUserNameExists(username)) {
            return ResponseEntity.ok(false);
        }
        User newUser = new User(username, username, username, password, email, userType, 0);
        userService.saveUser(newUser);
        return ResponseEntity.ok(true);
    }
    @PostMapping("/api/users/ban")
    public ResponseEntity<?> banUser(@RequestParam (value = "username") String username) {
        try {
            Optional<User> oUser = userService.findUserByUsername(username);
            if(!oUser.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found.");
            }
            User user = oUser.get();
            user.setBanned(true);
            userService.saveUser(user);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error banning user. Maybe  you gave no username?");
        }
    }

    @PostMapping("/api/users/addFavorite")
    public ResponseEntity<?> addFavorite(@RequestBody Map<String, Object> request) {
        try {
            String username = (String) request.get("username");
            Object idObject = request.get("listingID");
            Long id = null;
          
            if (idObject instanceof Integer) {
                id = ((Integer) idObject).longValue(); 
            } else if (idObject instanceof Long) {
                id = (Long) idObject;  
            }
            Optional<Listing> oListing = listingService.findListingById(id);
            if(!oListing.isPresent()) {
                return ResponseEntity.status(404).body("Listing not found.");
            }
            Optional<User> oUser = userService.findUserByUsername(username);
            if(!oUser.isPresent()) {
                return ResponseEntity.status(404).body("User not found.");
            }
            Listing listing = oListing.get();
            User user = oUser.get();
            Set<Listing> favorites = user.getFavoriteListings();
            favorites.add(listing);
            user.setFavoriteListings(favorites);
            userService.saveUser(user);
            return ResponseEntity.ok("Added listing to favorites.");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error adding favorite listing: " + e.getMessage());
        }
    }

    @DeleteMapping("/api/users/deleteFavorite")
    public ResponseEntity<?> deleteFavorite(@RequestBody Map<String, Object> request) {
        try {
            String username = (String) request.get("username");
            Object idObject = request.get("listingID");
            Long id = null;

            if (idObject instanceof Integer) {
                id = ((Integer) idObject).longValue(); 
            } else if (idObject instanceof Long) {
                id = (Long) idObject;  
            }
            Optional<Listing> oListing = listingService.findListingById(id);
            if(!oListing.isPresent()) {
                return ResponseEntity.status(404).body("Listing not found.");
            }
            Optional<User> oUser = userService.findUserByUsername(username);
            if(!oUser.isPresent()) {
                return ResponseEntity.status(404).body("User not found.");
            }
            Listing listing = oListing.get();
            User user = oUser.get();
            Set<Listing> favorites = user.getFavoriteListings();
            favorites.remove(listing);
            user.setFavoriteListings(favorites);
            userService.saveUser(user);
            return ResponseEntity.ok("Removed listing to favorites.");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error removing favorite listing: " + e.getMessage());
        }
    }

    @GetMapping("/api/users/getToken")
    public ResponseEntity<String> getToken(@RequestParam(value = "username") String username) {
        String token = JWT.create().withSubject(username).withExpiresAt(new Date(System.currentTimeMillis()+3600000)).sign(Algorithm.HMAC256("123"));
        return ResponseEntity.ok(token);
    }

}
