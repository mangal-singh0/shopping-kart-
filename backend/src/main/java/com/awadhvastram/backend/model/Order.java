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
@Document(collection = "orders")
public class Order {
  @Id
  private String id;
  private String userId;
  private List<OrderItem> items;
  private Double totalAmount;
  private String shippingAddress;
  private String status; // PENDING, PROCESSING, PACKED, SHIPPED, OUT_FOR_DELIVERY, DELIVERED, CANCELLED
  private String createdAt;
  private String estimatedDeliveryDate;
  private String trackingId;
  private List<TrackingStep> trackingHistory;
}
