package com.fashionstore.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApiResponseDto<T> {
    private boolean success;
    private String message;
    private T data;

    public static <T> ApiResponseDto<T> success(T data) {
        return new ApiResponseDtoBuilder<T>()
                .success(true)
                .message("Success")
                .data(data)
                .build();
    }

    public static <T> ApiResponseDto<T> error(String message) {
        return new ApiResponseDtoBuilder<T>()
                .success(false)
                .message(message)
                .build();
    }
    
    public static class ApiResponseDtoBuilder<T> {
        private ApiResponseDto<T> apiResponse = new ApiResponseDto<>();
        
        public ApiResponseDtoBuilder<T> success(boolean success) {
            apiResponse.setSuccess(success);
            return this;
        }
        
        public ApiResponseDtoBuilder<T> message(String message) {
            apiResponse.setMessage(message);
            return this;
        }
        
        public ApiResponseDtoBuilder<T> data(T data) {
            apiResponse.setData(data);
            return this;
        }
        
        public ApiResponseDto<T> build() {
            return apiResponse;
        }
    }
    
    // Getters and Setters
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public T getData() {
        return data;
    }
    
    public void setData(T data) {
        this.data = data;
    }
}