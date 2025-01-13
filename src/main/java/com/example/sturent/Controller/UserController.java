package com.example.sturent.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import com.example.sturent.Repositories.UserRepository;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.example.sturent.Entities.User;
import com.example.sturent.Services.UserService;

import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Controller
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/api/users/add")
    public ResponseEntity<Map<String, String>> addUser(@RequestBody User user) {

        userService.saveUser(user);

        String message = "User " + user.getUsername() + " successfully added!";
        Map<String, String> response = new HashMap<>();
        response.put("message", message);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/api/users/all")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.findAllUsers();
        return ResponseEntity.ok(users);
    }

    @GetMapping("/api/users/search")
    public ResponseEntity<List<User>> searchUsers(@RequestParam String name) {
        List<User> users = userService.findUsersByName(name);
        return ResponseEntity.ok(users);
    }

    @PostMapping("/api/users/resetUnreadMessages")
    public ResponseEntity<?> resetUnreadMessages(@RequestParam String username) {
        Optional<User> userOptional = userRepository.findByUsername(username);

        if (userOptional.isPresent()) {
            User user = userOptional.get();
            user.setUnreadMessages(0); 
            userRepository.save(user);
            return ResponseEntity.ok(true);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found.");
        }
    }

    @PostMapping("/api/users/login")
    public ResponseEntity<Boolean> loginUser(
        @RequestParam(value = "username") String username,
        @RequestParam(value = "password") String password
    ) {
        return ResponseEntity.ok(userService.checkLogin(username, password));
    }

    @PostMapping("/api/users/registration")
    public ResponseEntity<Boolean> registerUser(
        @RequestParam(value = "username") String username,
        @RequestParam(value = "password") String password,
        @RequestParam(value = "email") String email,
        @RequestParam(value = "userType") String userType
    ) {
        if(userService.checkUserNameExists(username)) {
            return ResponseEntity.ok(false);
        }
        User newUser = new User(username, "Max", "Musterman", password, email, userType);
        userService.saveUser(newUser);
        return ResponseEntity.ok(true);
    }

    /*Get token  from frontend
    JWTVerifier ver = JWT.require(Algorithm.HMAC256("123"));
    DecodedJWT cleanToken = ver.verify(token);
    String username = cleanToken.getSubject();*/


    @GetMapping("/api/users/getToken")
    public ResponseEntity<String> getToken(@RequestParam(value = "username") String username) {
        String token = JWT.create().withSubject(username).withExpiresAt(new Date(System.currentTimeMillis()+3600000)).sign(Algorithm.HMAC256("123"));
        return ResponseEntity.ok(token);
    }

}
