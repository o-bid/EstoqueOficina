package com.estoque.realcar.config;

import com.estoque.realcar.entities.User;
import com.estoque.realcar.entities.UserRole;
import com.estoque.realcar.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Bean
    CommandLineRunner initAdminUser() {
        return args -> {
            String username = "abdiel";
            if (!userRepository.findByUsername(username).isPresent()) {
                User admin = new User();
                admin.setUsername(username);
                admin.setPassword(passwordEncoder.encode("Admin@2026!"));
                admin.setRole(UserRole.ADMIN);
                userRepository.save(admin);
                System.out.println("============================================================");
                System.out.println(" USUÁRIO ADMIN CRIADO:");
                System.out.println("   Usuário: " + username);
                System.out.println("   Senha:   Admin@2026!");
                System.out.println("   Role:    ADMIN");
                System.out.println(" ⚠️  Altere a senha no primeiro acesso!");
                System.out.println("============================================================");
            } else {
                System.out.println("Usuário admin '" + username + "' já existe.");
            }
        };
    }
}