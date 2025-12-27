package com.awadhvastram.backend.model;

import java.util.List;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "products")
public class Product {
  @Id
  private String id;
  private String name;
  private String description;
  private Double price;
  private String category;
  private List<String> images;
  private String unit; // Piece, MM, ML
  private String sellerId;
  private List<String> colors;
  private List<String> sizes;
  private Integer inventory;
  private String createdAt;
  private List<Review> reviews;
  private Double averageRating = 0.0;

  @Data
  @NoArgsConstructor
  @AllArgsConstructor
  public static class Review {
    private String username;
    private Integer rating;
    private String comment;
    private List<String> images;
    private String createdAt;
  }
}
