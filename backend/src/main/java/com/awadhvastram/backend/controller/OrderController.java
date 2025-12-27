package com.awadhvastram.backend.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.awadhvastram.backend.model.Order;
import com.awadhvastram.backend.repository.OrderRepository;
import java.time.LocalDateTime;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/orders")
public class OrderController {
  @Autowired
  OrderRepository orderRepository;

  @PostMapping
  @PreAuthorize("hasRole('USER') or hasRole('SELLER') or hasRole('ADMIN')")
  public Order createOrder(@RequestBody Order order) {
    String now = LocalDateTime.now().toString();
    order.setCreatedAt(now);
    order.setStatus("PENDING");
    order.setEstimatedDeliveryDate(LocalDateTime.now().plusDays(7).toString());
    
    com.awadhvastram.backend.model.TrackingStep initialStep = new com.awadhvastram.backend.model.TrackingStep(
        "PENDING", 
        "Order placed successfully. We are waiting for seller confirmation.", 
        now
    );
    order.setTrackingHistory(new java.util.ArrayList<com.awadhvastram.backend.model.TrackingStep>(java.util.List.of(initialStep)));
    
    return orderRepository.save(order);
  }

  @GetMapping("/{id}")
  @PreAuthorize("hasRole('USER') or hasRole('SELLER') or hasRole('ADMIN')")
  public ResponseEntity<Order> getOrderById(@PathVariable String id) {
    return orderRepository.findById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
  }

  @GetMapping("/user/{userId}")
  @PreAuthorize("hasRole('USER') or hasRole('SELLER') or hasRole('ADMIN')")
  public List<Order> getUserOrders(@PathVariable String userId) {
    return orderRepository.findByUserId(userId);
  }

  @GetMapping
  @PreAuthorize("hasRole('ADMIN') or hasRole('SELLER')")
  public List<Order> getAllOrders() {
    return orderRepository.findAll();
  }

  @PutMapping("/{id}/status")
  @PreAuthorize("hasRole('ADMIN') or hasRole('SELLER')")
  public ResponseEntity<Order> updateOrderStatus(@PathVariable String id, @RequestBody String status) {
    String trimmedStatus = status.trim();
    return orderRepository.findById(id)
        .map(order -> {
          order.setStatus(trimmedStatus);
          
          if (trimmedStatus.equals("SHIPPED") && (order.getTrackingId() == null || order.getTrackingId().isEmpty())) {
              order.setTrackingId("AV-" + java.util.UUID.randomUUID().toString().substring(0, 8).toUpperCase());
          }
          
          String description;
          switch (trimmedStatus) {
            case "PROCESSING":
                description = "Your order is being processed and prepared.";
                break;
            case "PACKED":
                description = "Our team has carefully packed your items and they are ready for dispatch.";
                break;
            case "SHIPPED":
                description = "Your order has been handed over to our delivery partner.";
                break;
            case "OUT_FOR_DELIVERY":
                description = "Our delivery executive is on the way to your location.";
                break;
            case "DELIVERED":
                description = "Order delivered successfully. Enjoy your Awadh Vastram wear!";
                break;
            case "CANCELLED":
                description = "Order has been cancelled.";
                break;
            default:
                description = "Order status updated to " + trimmedStatus;
          }

          com.awadhvastram.backend.model.TrackingStep step = new com.awadhvastram.backend.model.TrackingStep(
              trimmedStatus,
              description,
              LocalDateTime.now().toString()
          );
          
          if (order.getTrackingHistory() == null) {
              order.setTrackingHistory(new java.util.ArrayList<com.awadhvastram.backend.model.TrackingStep>());
          }
          order.getTrackingHistory().add(step);
          
          return ResponseEntity.ok(orderRepository.save(order));
        })
        .orElse(ResponseEntity.notFound().build());
  }
}
