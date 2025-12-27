package com.awadhvastram.backend.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import com.awadhvastram.backend.model.ERole;
import com.awadhvastram.backend.model.Role;
import com.awadhvastram.backend.repository.RoleRepository;

@Configuration
public class SeedConfig {
    @Bean
    CommandLineRunner initDatabase(RoleRepository roleRepository) {
        return args -> {
            if (roleRepository.findByName(ERole.ROLE_USER).isEmpty()) {
                roleRepository.save(new Role(null, ERole.ROLE_USER));
            }
            if (roleRepository.findByName(ERole.ROLE_SELLER).isEmpty()) {
                roleRepository.save(new Role(null, ERole.ROLE_SELLER));
            }
            if (roleRepository.findByName(ERole.ROLE_ADMIN).isEmpty()) {
                roleRepository.save(new Role(null, ERole.ROLE_ADMIN));
            }
        };
    }
}
