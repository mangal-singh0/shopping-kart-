package com.awadhvastram.backend.controller;

import java.util.List;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class JwtResponse {
  private String token;
  private String id;
  private String username;
  private String email;
  private List<String> roles;
}
