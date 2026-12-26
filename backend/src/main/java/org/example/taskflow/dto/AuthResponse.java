package org.example.taskflow.dto;

public class AuthResponse {
    private String token;
    private String name;
    private Long id;

    public AuthResponse(String token, String name, Long id) {
        this.token = token;
        this.name = name;
        this.id = id;
    }

    public String getToken() {
        return token;
    }

    public String getName() {
        return name;
    }

    public Long getId() {
        return id;
    }
}
