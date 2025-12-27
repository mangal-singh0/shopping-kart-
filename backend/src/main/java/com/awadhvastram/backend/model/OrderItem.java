package com.awadhvastram.backend.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderItem {
  private String productId;
  private String productName;
  private Integer quantity;
  private Double price;
}
