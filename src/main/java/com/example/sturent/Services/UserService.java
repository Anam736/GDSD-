package com.example.sturent.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.sturent.Entities.User;
import com.example.sturent.Repositories.UserRepository;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User saveUser(User user)  {
        return userRepository.save(user);
    }

    public List<User> findAllUsers() {
        return userRepository.findAll();
    }

    public List<User> findUsersByName(String name) {
        return userRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(name, name);
    }

    public Boolean checkLogin(String username, String password) {
        return userRepository.existsByUsernameAndPassword(username, password);
    }

    public Boolean checkUserNameExists(String username) {
        return userRepository.existsByUsername(username);
    }

    public void resetDatabase() {
        userRepository.deleteAll();

        User user0 = new User("Admin", "Sebastian", "Schulz", "50d858e0985ecc7f60418aaf0cc5ab587f42c2570a884095a9e8ccacd0f6545c", "example@email.com", "Admin");
        User user1 = new User("ClaireBrown", "Claire", "Brown", "50d858e0985ecc7f60418aaf0cc5ab587f42c2570a884095a9e8ccacd0f6545c", "example@email.com", "Student");
        User user2 = new User("HeidiKlum", "Heidi", "Klum", "50d858e0985ecc7f60418aaf0cc5ab587f42c2570a884095a9e8ccacd0f6545c", "example@email.com", "Student");
        User user3 = new User("EduardHerpers", "Eduard", "Herpers", "50d858e0985ecc7f60418aaf0cc5ab587f42c2570a884095a9e8ccacd0f6545c", "example@email.com", "Landlord");
        User user4 = new User("MaxMustermann", "Max", "Mustermann", "50d858e0985ecc7f60418aaf0cc5ab587f42c2570a884095a9e8ccacd0f6545c", "example@email.com", "Landlord");

        userRepository.save(user0);
        userRepository.save(user1);
        userRepository.save(user2);
        userRepository.save(user3);
        userRepository.save(user4);
    }

    public Optional<User> findUserByUsername(String username) {
        return userRepository.findByUsername(username);
    }
    
    public boolean resetUnreadMessages(String username) {
        Optional<User> userOptional = userRepository.findByUsername(username);

        if (userOptional.isPresent()) {
            User user = userOptional.get();
            user.setUnreadMessages(0);
            userRepository.save(user);
            return true;
        }
        return false;
    }
}
