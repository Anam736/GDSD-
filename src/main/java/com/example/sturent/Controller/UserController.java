package com.example.sturent.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.example.sturent.Entities.User;
import com.example.sturent.Services.UserService;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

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

    @GetMapping("/api/users/login")
    public ResponseEntity<Boolean> loginUser(
        @RequestParam(value = "username") String username,
        @RequestParam(value = "password") String password
    ) {
        return ResponseEntity.ok(userService.checkLogin(username, password));
    }
}