package com.fashionstore.dto.user;

import com.fashionstore.model.User;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {
    private Long id;
    private String email;
    private String firstName;
    private String lastName;
    private String phone;
    private User.Role role;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    public static UserDTOBuilder builder() {
        return new UserDTOBuilder();
    }
    
    public static class UserDTOBuilder {
        private UserDTO userDTO = new UserDTO();
        
        public UserDTOBuilder id(Long id) {
            userDTO.setId(id);
            return this;
        }
        
        public UserDTOBuilder email(String email) {
            userDTO.setEmail(email);
            return this;
        }
        
        public UserDTOBuilder firstName(String firstName) {
            userDTO.setFirstName(firstName);
            return this;
        }
        
        public UserDTOBuilder lastName(String lastName) {
            userDTO.setLastName(lastName);
            return this;
        }
        
        public UserDTOBuilder phone(String phone) {
            userDTO.setPhone(phone);
            return this;
        }
        
        public UserDTOBuilder role(User.Role role) {
            userDTO.setRole(role);
            return this;
        }
        
        public UserDTOBuilder createdAt(LocalDateTime createdAt) {
            userDTO.setCreatedAt(createdAt);
            return this;
        }
        
        public UserDTOBuilder updatedAt(LocalDateTime updatedAt) {
            userDTO.setUpdatedAt(updatedAt);
            return this;
        }
        
        public UserDTO build() {
            return userDTO;
        }
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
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
    
    public User.Role getRole() {
        return role;
    }
    
    public void setRole(User.Role role) {
        this.role = role;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
