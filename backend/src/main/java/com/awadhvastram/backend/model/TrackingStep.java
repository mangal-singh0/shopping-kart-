package com.awadhvastram.backend.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TrackingStep {
  private String status;
  private String description;
  private String timestamp;
}
