package com.fashionstore.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
public class User extends BaseEntity {
    
    @Column(nullable = false, unique = true)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    @Column(name = "first_name", nullable = false)
    private String firstName;
    
    @Column(name = "last_name", nullable = false)
    private String lastName;
    
    @Column(nullable = false)
    private String phone;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;
    
    @Column(nullable = false)
    private boolean active = true;
    
    @Column(name = "email_verified", nullable = false)
    private boolean emailVerified = false;
    
    @Column(name = "email_verification_token")
    private String emailVerificationToken;
    
    @Column(name = "password_reset_token")
    private String passwordResetToken;
    
    @Column(name = "password_reset_token_expiry")
    private LocalDateTime passwordResetTokenExpiry;
    
    public enum Role {
        USER, ADMIN
    }
    
    // Getters and Setters (temporary workaround for Lombok issue)
    public Long getId() {
        return super.getId();
    }
    
    public void setId(Long id) {
        super.setId(id);
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public String getPassword() {
        return password;
    }
    
    public void setPassword(String password) {
        this.password = password;
    }
    
    public String getFirstName() {
        return firstName;
    }
    
    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }
    
    public String getLastName() {
        return lastName;
    }
    
    public void setLastName(String lastName) {
        this.lastName = lastName;
    }
    
    public String getPhone() {
        return phone;
    }
    
    public void setPhone(String phone) {
        this.phone = phone;
    }
    
    public Role getRole() {
        return role;
    }
    
    public void setRole(Role role) {
        this.role = role;
    }
    
    public boolean isActive() {
        return active;
    }
    
    public void setActive(boolean active) {
        this.active = active;
    }
    
    public boolean isEmailVerified() {
        return emailVerified;
    }
    
    public void setEmailVerified(boolean emailVerified) {
        this.emailVerified = emailVerified;
    }
    
    public String getEmailVerificationToken() {
        return emailVerificationToken;
    }
    
    public void setEmailVerificationToken(String emailVerificationToken) {
        this.emailVerificationToken = emailVerificationToken;
    }
    
    public String getPasswordResetToken() {
        return passwordResetToken;
    }
    
    public void setPasswordResetToken(String passwordResetToken) {
        this.passwordResetToken = passwordResetToken;
    }
    
    public LocalDateTime getPasswordResetTokenExpiry() {
        return passwordResetTokenExpiry;
    }
    
    public void setPasswordResetTokenExpiry(LocalDateTime passwordResetTokenExpiry) {
        this.passwordResetTokenExpiry = passwordResetTokenExpiry;
    }
    
    public LocalDateTime getCreatedAt() {
        return super.getCreatedAt();
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        super.setCreatedAt(createdAt);
    }
    
    public LocalDateTime getUpdatedAt() {
        return super.getUpdatedAt();
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        super.setUpdatedAt(updatedAt);
    }
    
    public static UserBuilder builder() {
        return new UserBuilder();
    }
    
    public static class UserBuilder {
        private User user = new User();
        
        public UserBuilder id(Long id) {
            user.setId(id);
            return this;
        }
        
        public UserBuilder email(String email) {
            user.setEmail(email);
            return this;
        }
        
        public UserBuilder password(String password) {
            user.setPassword(password);
            return this;
        }
        
        public UserBuilder firstName(String firstName) {
            user.setFirstName(firstName);
            return this;
        }
        
        public UserBuilder lastName(String lastName) {
            user.setLastName(lastName);
            return this;
        }
        
        public UserBuilder phone(String phone) {
            user.setPhone(phone);
            return this;
        }
        
        public UserBuilder role(Role role) {
            user.setRole(role);
            return this;
        }
        
        public UserBuilder active(boolean active) {
            user.setActive(active);
            return this;
        }
        
        public UserBuilder emailVerified(boolean emailVerified) {
            user.setEmailVerified(emailVerified);
            return this;
        }
        
        public UserBuilder emailVerificationToken(String token) {
            user.setEmailVerificationToken(token);
            return this;
        }
        
        public UserBuilder passwordResetToken(String token) {
            user.setPasswordResetToken(token);
            return this;
        }
        
        public UserBuilder passwordResetTokenExpiry(LocalDateTime expiry) {
            user.setPasswordResetTokenExpiry(expiry);
            return this;
        }
        
        public UserBuilder createdAt(LocalDateTime createdAt) {
            user.setCreatedAt(createdAt);
            return this;
        }
        
        public UserBuilder updatedAt(LocalDateTime updatedAt) {
            user.setUpdatedAt(updatedAt);
            return this;
        }
        
        public User build() {
            return user;
        }
    }
}