package com.minitaskmanager.demo.service;

import com.minitaskmanager.demo.model.User;
import com.minitaskmanager.demo.model.UserRole;
import com.minitaskmanager.demo.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }
    public User registerUser(User user){
        // Check if username already exists
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            throw new IllegalArgumentException("Username already exists: " + user.getUsername());
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        
        // Set default role to USER if not provided
        if (user.getRole() == null) {
            user.setRole(UserRole.USER);
        }
        
        return userRepository.save(user);
    }
}
