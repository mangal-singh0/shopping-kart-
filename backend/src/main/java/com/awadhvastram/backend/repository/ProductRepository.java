package com.awadhvastram.backend.repository;

import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.awadhvastram.backend.model.Product;

public interface ProductRepository extends MongoRepository<Product, String> {
  List<Product> findByCategory(String category);
  List<Product> findBySellerId(String sellerId);
}
