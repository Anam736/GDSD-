package com.example.sturent.Controller;

import org.apache.catalina.connector.Response;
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

import java.util.*;

@Controller
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/api/users/add")
    public ResponseEntity<Map<String, String>> addUser(@RequestBody User user) {

        userService.saveUser(user);

        String message = "User " + user.getUsername() + " successfully added!";
        Map<String, String> response = new HashMap<>();
        response.put("message", message);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/api/users/changeUserInfo")
    public ResponseEntity<?> updateUserInfo(@RequestBody User user) {
        if(userService.checkUserNameExists(user.getUsername())) {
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
        User newUser = new User(username, "Max", "Musterman", password, email, userType, 0);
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
