package com.fashionstore.service;

import com.fashionstore.exception.ResourceNotFoundException;
import com.fashionstore.model.Product;
import com.fashionstore.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public Page<Product> getAllProducts(Pageable pageable, String category, String search) {
        if (category != null && !category.isEmpty()) {
            // For now, use category ID instead of slug
            try {
                Long categoryId = Long.parseLong(category);
                return productRepository.findByCategoryIdAndActive(categoryId, pageable);
            } catch (NumberFormatException e) {
                // If not a number, search by name
                return productRepository.findByNameContainingIgnoreCaseAndActive(category, pageable);
            }
        } else if (search != null && !search.isEmpty()) {
            return productRepository.findByNameContainingIgnoreCaseAndActive(search, pageable);
        } else {
            return productRepository.findByActive(pageable);
        }
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
    }

    public List<Product> getFeaturedProducts() {
        return productRepository.findByFeaturedTrueAndActiveTrue();
    }

    public List<Product> getTrendingProducts() {
        return productRepository.findByTrendingTrueAndActiveTrue();
    }

    public Product createProduct(Product product) {
        return productRepository.save(product);
    }

    public Product updateProduct(Long id, Product productDetails) {
        Product product = getProductById(id);
        
        product.setName(productDetails.getName());
        product.setDescription(productDetails.getDescription());
        product.setPrice(productDetails.getPrice());
        product.setDiscountPrice(productDetails.getDiscountPrice());
        product.setBrand(productDetails.getBrand());
        product.setFeatured(productDetails.getFeatured());
        product.setTrending(productDetails.getTrending());
        product.setActive(productDetails.getActive());
        product.setImageUrl(productDetails.getImageUrl());
        
        return productRepository.save(product);
    }

    public void deleteProduct(Long id) {
        Product product = getProductById(id);
        productRepository.delete(product);
    }

    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategoryIdAndActive(categoryId);
    }

    public List<Product> searchProducts(String query) {
        return productRepository.findByNameContainingIgnoreCaseAndActive(query, PageRequest.of(0, 50)).getContent();
    }
}
