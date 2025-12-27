package com.awadhvastram.backend.controller;

import java.util.Set;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SignupRequest {
  private String username;
  private String email;
  private String password;
  private Set<String> roles;
}
