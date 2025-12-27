package com.awadhvastram.backend.controller;

import java.util.List;
import java.util.Set;
import java.util.HashSet;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.awadhvastram.backend.model.User;
import com.awadhvastram.backend.model.Role;
import com.awadhvastram.backend.model.ERole;
import com.awadhvastram.backend.repository.UserRepository;
import com.awadhvastram.backend.repository.RoleRepository;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
  @Autowired
  UserRepository userRepository;
  
  @Autowired
  RoleRepository roleRepository;

  @GetMapping("/users")
  public List<User> getAllUsers() {
    return userRepository.findAll();
  }

  @PutMapping("/users/{id}/role")
  public ResponseEntity<?> updateUserRole(@PathVariable String id, @RequestBody String roleName) {
    return userRepository.findById(id)
        .map(user -> {
          Set<Role> roles = new HashSet<>();
          ERole erole = ERole.valueOf("ROLE_" + roleName.toUpperCase());
          Role role = roleRepository.findByName(erole)
              .orElseThrow(() -> new RuntimeException("Error: Role is not found."));
          roles.add(role);
          user.setRoles(roles);
          userRepository.save(user);
          return ResponseEntity.ok(new MessageResponse("User role updated to " + roleName));
        })
        .orElse(ResponseEntity.notFound().build());
  }

  @DeleteMapping("/users/{id}")
  public ResponseEntity<?> deleteUser(@PathVariable String id) {
    userRepository.deleteById(id);
    return ResponseEntity.ok(new MessageResponse("User deleted successfully!"));
  }
}
