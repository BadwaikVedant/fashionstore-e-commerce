package com.fashionstore.controller;

import com.fashionstore.dto.ApiResponseDto;
import com.fashionstore.model.Product;
import com.fashionstore.service.ImageService;
import com.fashionstore.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

    @Autowired
    private ProductService productService;

    @Autowired
    private ImageService imageService;

    @GetMapping
    public ResponseEntity<ApiResponseDto<Page<Product>>> getAllProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search
    ) {
        Sort.Direction direction = sortDir.equalsIgnoreCase("desc") ? 
            Sort.Direction.DESC : Sort.Direction.ASC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
        
        Page<Product> products = productService.getAllProducts(pageable, category, search);
        ApiResponseDto<Page<Product>> response = new ApiResponseDto<>();
        response.setSuccess(true);
        response.setMessage("Products retrieved successfully");
        response.setData(products);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponseDto<Product>> getProductById(@PathVariable Long id) {
        Product product = productService.getProductById(id);
        ApiResponseDto<Product> response = new ApiResponseDto<>();
        response.setSuccess(true);
        response.setMessage("Product retrieved successfully");
        response.setData(product);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/featured")
    public ResponseEntity<ApiResponseDto<List<Product>>> getFeaturedProducts() {
        List<Product> products = productService.getFeaturedProducts();
        ApiResponseDto<List<Product>> response = new ApiResponseDto<>();
        response.setSuccess(true);
        response.setMessage("Featured products retrieved successfully");
        response.setData(products);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/trending")
    public ResponseEntity<ApiResponseDto<List<Product>>> getTrendingProducts() {
        List<Product> products = productService.getTrendingProducts();
        ApiResponseDto<List<Product>> response = new ApiResponseDto<>();
        response.setSuccess(true);
        response.setMessage("Trending products retrieved successfully");
        response.setData(products);
        return ResponseEntity.ok(response);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponseDto<Product>> createProduct(
            @Valid @RequestBody Product product) {
        Product createdProduct = productService.createProduct(product);
        ApiResponseDto<Product> response = new ApiResponseDto<>();
        response.setSuccess(true);
        response.setMessage("Product created successfully");
        response.setData(createdProduct);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{id}/image")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponseDto<String>> uploadProductImage(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file) {
        try {
            String imagePath = imageService.uploadImage(file, "products");
            Product product = productService.getProductById(id);
            product.setImageUrl(imagePath);
            productService.updateProduct(id, product);
            
            ApiResponseDto<String> response = new ApiResponseDto<>();
            response.setSuccess(true);
            response.setMessage("Image uploaded successfully");
            response.setData(imagePath);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            ApiResponseDto<String> response = new ApiResponseDto<>();
            response.setSuccess(false);
            response.setMessage("Failed to upload image: " + e.getMessage());
            response.setData(null);
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponseDto<Product>> updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody Product product) {
        Product updatedProduct = productService.updateProduct(id, product);
        ApiResponseDto<Product> response = new ApiResponseDto<>();
        response.setSuccess(true);
        response.setMessage("Product updated successfully");
        response.setData(updatedProduct);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponseDto<String>> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        ApiResponseDto<String> response = new ApiResponseDto<>();
        response.setSuccess(true);
        response.setMessage("Product deleted successfully");
        response.setData("Product with id " + id + " has been deleted");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<ApiResponseDto<List<Product>>> getProductsByCategory(@PathVariable Long categoryId) {
        List<Product> products = productService.getProductsByCategory(categoryId);
        ApiResponseDto<List<Product>> response = new ApiResponseDto<>();
        response.setSuccess(true);
        response.setMessage("Products by category retrieved successfully");
        response.setData(products);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponseDto<List<Product>>> searchProducts(@RequestParam String query) {
        List<Product> products = productService.searchProducts(query);
        ApiResponseDto<List<Product>> response = new ApiResponseDto<>();
        response.setSuccess(true);
        response.setMessage("Products searched successfully");
        response.setData(products);
        return ResponseEntity.ok(response);
    }
}
