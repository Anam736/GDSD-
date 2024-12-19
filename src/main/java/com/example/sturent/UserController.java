package com.example.sturent;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.auth0.jwt.JWT;
import com.auth0.jwt.JWTVerifier;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Date;

@Controller
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/api/users/add")
    public ResponseEntity<Map<String, String>> addUser(@RequestBody User user) {

        userRepository.save(user);

        String message = "User " + user.getUsername() + " successfully added!";
        Map<String, String> response = new HashMap<>();
        response.put("message", message);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/api/users/all")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userRepository.findAll();
        return ResponseEntity.ok(users);
    }

    @GetMapping("/api/users/search")
    public ResponseEntity<List<User>> searchUsers(@RequestParam String name) {
        List<User> users = userRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(name, name);
        return ResponseEntity.ok(users);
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
