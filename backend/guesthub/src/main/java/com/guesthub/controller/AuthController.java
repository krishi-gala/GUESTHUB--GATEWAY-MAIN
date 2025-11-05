package com.guesthub.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.guesthub.model.ApiResponse;
import com.guesthub.model.User;
import com.guesthub.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {
    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            logger.info("Attempting to register user with email: {}", user.getEmail());
            
            // Validate required fields
            if (user.getEmail() == null || user.getEmail().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(new ApiResponse(false, "Email is required"));
            }
            if (user.getPassword() == null || user.getPassword().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(new ApiResponse(false, "Password is required"));
            }
            if (user.getName() == null || user.getName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(new ApiResponse(false, "Name is required"));
            }
            
            // Validate email format
            if (!user.getEmail().matches("^[A-Za-z0-9+_.-]+@(.+)$")) {
                return ResponseEntity.badRequest().body(new ApiResponse(false, "Invalid email format"));
            }
            
            // Validate password strength (at least 6 characters)
            if (user.getPassword().length() < 6) {
                return ResponseEntity.badRequest().body(new ApiResponse(false, "Password must be at least 6 characters long"));
            }

            // Check if email already exists
            if (userRepository.existsByEmail(user.getEmail())) {
                logger.warn("Registration failed - email already exists: {}", user.getEmail());
                return ResponseEntity.badRequest().body(new ApiResponse(false, "Email already registered"));
            }

            // Validate and standardize role
            String role = user.getRole();
            if (role == null || role.trim().isEmpty()) {
                role = "guest";
            } else {
                role = role.trim().toLowerCase();
                if (!role.equals("guest") && !role.equals("staff") && !role.equals("admin")) {
                    return ResponseEntity.badRequest().body(new ApiResponse(false, "Invalid role. Must be guest, staff, or admin"));
                }
            }
            
            // Set standardized values
            user.setEmail(user.getEmail().trim().toLowerCase());
            user.setName(user.getName().trim());
            user.setRole(role);
            user.setPassword(passwordEncoder.encode(user.getPassword()));
            
            if (user.getPhone() != null) {
                user.setPhone(user.getPhone().trim());
                // Validate phone format if provided
                if (!user.getPhone().matches("^\\+?[0-9-]{10,}$")) {
                    return ResponseEntity.badRequest().body(new ApiResponse(false, "Invalid phone number format"));
                }
            }

            User savedUser = userRepository.save(user);
            logger.info("Successfully registered user with email: {}", savedUser.getEmail());
            
            return ResponseEntity.ok(new ApiResponse(true, "Registration successful!"));
        } catch (Exception e) {
            logger.error("Error during registration: ", e);
            return ResponseEntity.internalServerError().body(new ApiResponse(false, "Registration failed: " + e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        try {
            // Validate required fields
            if (loginRequest.getEmail() == null || loginRequest.getEmail().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(new ApiResponse(false, "Email is required"));
            }
            if (loginRequest.getPassword() == null || loginRequest.getPassword().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(new ApiResponse(false, "Password is required"));
            }

            // Standardize email
            String email = loginRequest.getEmail().trim().toLowerCase();
            
            // Find user
            User user = userRepository.findByEmail(email)
                .orElse(null);
                
            // Don't reveal whether user exists or password is wrong
            if (user == null || !passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
                logger.warn("Failed login attempt for email: {}", email);
                return ResponseEntity.status(401).body(new ApiResponse(false, "Invalid email or password"));
            }

            // Validate and enforce role if provided
            if (loginRequest.getRole() != null && !loginRequest.getRole().trim().isEmpty()) {
                String requestedRole = loginRequest.getRole().trim().toLowerCase();
                String actualRole = user.getRole() != null ? user.getRole().trim().toLowerCase() : "guest";
                
                // Validate role format
                if (!requestedRole.equals("guest") && !requestedRole.equals("staff") && !requestedRole.equals("admin")) {
                    return ResponseEntity.badRequest().body(new ApiResponse(false, "Invalid role. Must be guest, staff, or admin"));
                }
                
                // Check role match
                if (!actualRole.equals(requestedRole)) {
                    logger.warn("Role mismatch for user {}: requested={}, actual={}", email, requestedRole, actualRole);
                    return ResponseEntity.status(403).body(new ApiResponse(false, 
                        String.format("Access denied. You are registered as '%s', but trying to login as '%s'", 
                        actualRole, requestedRole)));
                }
            }

            // Create success response without sensitive data
            user.setPassword(null);
            logger.info("Successful login for user: {}", email);
            return ResponseEntity.ok(user);
            
        } catch (Exception e) {
            logger.error("Unexpected error during login", e);
            return ResponseEntity.internalServerError().body(new ApiResponse(false, "An unexpected error occurred"));
        }
    }

    public static class LoginRequest {
        private String email;
        private String password;
        private String role;

        // Getters and setters
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
    }
}
