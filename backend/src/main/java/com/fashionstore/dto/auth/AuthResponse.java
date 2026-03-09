package com.fashionstore.dto.auth;

import com.fashionstore.dto.user.UserDTO;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String refreshToken;
    private UserDTO user;
    
    public static AuthResponseBuilder builder() {
        return new AuthResponseBuilder();
    }
    
    public static class AuthResponseBuilder {
        private AuthResponse authResponse = new AuthResponse();
        
        public AuthResponseBuilder token(String token) {
            authResponse.setToken(token);
            return this;
        }
        
        public AuthResponseBuilder refreshToken(String refreshToken) {
            authResponse.setRefreshToken(refreshToken);
            return this;
        }
        
        public AuthResponseBuilder user(UserDTO user) {
            authResponse.setUser(user);
            return this;
        }
        
        public AuthResponse build() {
            return authResponse;
        }
    }
    
    // Getters and Setters
    public String getToken() {
        return token;
    }
    
    public void setToken(String token) {
        this.token = token;
    }
    
    public String getRefreshToken() {
        return refreshToken;
    }
    
    public void setRefreshToken(String refreshToken) {
        this.refreshToken = refreshToken;
    }
    
    public UserDTO getUser() {
        return user;
    }
    
    public void setUser(UserDTO user) {
        this.user = user;
    }
}
