package com.minitaskmanager.demo.controller;

import com.minitaskmanager.demo.dto.LoginRequest;
import com.minitaskmanager.demo.exception.UnauthorizedException;
import com.minitaskmanager.demo.model.User;
import com.minitaskmanager.demo.repository.UserRepository;
import com.minitaskmanager.demo.security.JwtUtil;
import com.minitaskmanager.demo.service.UserService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")

public class AuthController {
    
    private final UserService userService;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;

    public AuthController(UserService userService, JwtUtil jwtUtil, 
                         PasswordEncoder passwordEncoder, UserRepository userRepository)
    {
        this.userService = userService;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
        this.userRepository = userRepository;
    }
    
    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody User user){
        try {
            User registeredUser = userService.registerUser(user);
            return ResponseEntity.status(HttpStatus.CREATED).body(registeredUser);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
        }
    }
    @PostMapping("/login")
    public String login(@Valid @RequestBody LoginRequest request){

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new UnauthorizedException("Invalid username or password"));

        if(!passwordEncoder.matches(request.getPassword(), user.getPassword())){
            throw new UnauthorizedException("Invalid username or password");
        }

        return jwtUtil.generateToken(user.getUsername());
    }
}
