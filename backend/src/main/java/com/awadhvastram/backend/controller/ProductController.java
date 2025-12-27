package com.awadhvastram.backend.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.awadhvastram.backend.model.Product;
import com.awadhvastram.backend.model.Product.Review;
import com.awadhvastram.backend.repository.ProductRepository;
import java.time.LocalDateTime;
import java.util.ArrayList;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/products")
public class ProductController {
  @Autowired
  ProductRepository productRepository;

  @GetMapping
  public List<Product> getAllProducts() {
    return productRepository.findAll();
  }

  @GetMapping("/{id}")
  public ResponseEntity<Product> getProductById(@PathVariable String id) {
    return productRepository.findById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
  }

  @GetMapping("/category/{category}")
  public List<Product> getProductsByCategory(@PathVariable String category) {
    return productRepository.findByCategory(category);
  }

  @PostMapping
  @PreAuthorize("hasRole('SELLER') or hasRole('ADMIN')")
  public Product createProduct(@RequestBody Product product) {
    product.setCreatedAt(LocalDateTime.now().toString());
    return productRepository.save(product);
  }

  @PutMapping("/{id}")
  @PreAuthorize("hasRole('SELLER') or hasRole('ADMIN')")
  public ResponseEntity<Product> updateProduct(@PathVariable String id, @RequestBody Product productDetails) {
    return productRepository.findById(id)
        .map(product -> {
          product.setName(productDetails.getName());
          product.setDescription(productDetails.getDescription());
          product.setPrice(productDetails.getPrice());
          product.setCategory(productDetails.getCategory());
          product.setImages(productDetails.getImages());
          product.setColors(productDetails.getColors());
          product.setSizes(productDetails.getSizes());
          product.setInventory(productDetails.getInventory());
          return ResponseEntity.ok(productRepository.save(product));
        })
        .orElse(ResponseEntity.notFound().build());
  }

  @DeleteMapping("/{id}")
  @PreAuthorize("hasRole('SELLER') or hasRole('ADMIN')")
  public ResponseEntity<?> deleteProduct(@PathVariable String id) {
    return productRepository.findById(id)
        .map(product -> {
          productRepository.delete(product);
          return ResponseEntity.ok(new MessageResponse("Product deleted successfully!"));
        })
        .orElse(ResponseEntity.notFound().build());
  }

  @GetMapping("/seller/{sellerId}")
  @PreAuthorize("hasRole('SELLER') or hasRole('ADMIN')")
  public List<Product> getProductsBySeller(@PathVariable String sellerId) {
    return productRepository.findBySellerId(sellerId);
  }

  @PostMapping("/{id}/reviews")
  public ResponseEntity<Product> addReview(@PathVariable String id, @RequestBody Review review) {
    return productRepository.findById(id)
        .map(product -> {
          if (product.getReviews() == null) {
            product.setReviews(new ArrayList<>());
          }
          review.setCreatedAt(LocalDateTime.now().toString());
          product.getReviews().add(review);
          
          // Update average rating
          double totalRating = product.getReviews().stream()
              .mapToInt(Review::getRating)
              .average()
              .orElse(0.0);
          product.setAverageRating(Math.round(totalRating * 10.0) / 10.0);
          
          return ResponseEntity.ok(productRepository.save(product));
        })
        .orElse(ResponseEntity.notFound().build());
  }
}
