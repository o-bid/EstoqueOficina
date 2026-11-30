package com.estoque.realcar.service;

import com.estoque.realcar.dto.UserDTO;
import com.estoque.realcar.entities.User;
import com.estoque.realcar.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import com.estoque.realcar.entities.UserRole;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public void registro(UserDTO userDTO) {
        if (userDTO.username() == null || userDTO.username().isBlank()
                || userDTO.password() == null || userDTO.password().length() < 8) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Informe usuário e senha com pelo menos 8 caracteres.");
        }
        if (userRepository.findByUsername(userDTO.username()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Nome de usuário já cadastrado.");
        }

        User user = new User();
        user.setUsername(userDTO.username().trim());
        user.setPassword(passwordEncoder.encode(userDTO.password()));
        // Cadastro público nunca pode conceder privilégios administrativos.
        user.setRole(UserRole.USER);
        userRepository.save(user);
    }



}
