package com.englishpro.dto;

public class AuthResponse {
    private String token;
    private Long id;
    private String fullName;
    private String email;
    private String role;
    private String currentLevel;
    private int streakDays;

    public AuthResponse() {}

    public AuthResponse(String token, Long id, String fullName, String email, String role, String currentLevel, int streakDays) {
        this.token = token;
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
        this.currentLevel = currentLevel;
        this.streakDays = streakDays;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public String getCurrentLevel() { return currentLevel; }
    public void setCurrentLevel(String currentLevel) { this.currentLevel = currentLevel; }
    public int getStreakDays() { return streakDays; }
    public void setStreakDays(int streakDays) { this.streakDays = streakDays; }
}
