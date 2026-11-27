package com.englishpro.controller;

import com.englishpro.dto.AuthResponse;
import com.englishpro.dto.LoginRequest;
import com.englishpro.dto.RegisterRequest;
import com.englishpro.entity.User;
import com.englishpro.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            AuthResponse response = authService.login(request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        try {
            AuthResponse response = authService.register(request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@RequestAttribute(value = "currentUserId", required = false) Long userId) {
        if (userId == null) {
            // Demo fallback user
            return ResponseEntity.ok(Map.of("fullName", "Học viên Demo", "email", "demo@englishpro.vn", "role", "ROLE_USER"));
        }
        User user = authService.getUserById(userId);
        return ResponseEntity.ok(user);
    }
}
