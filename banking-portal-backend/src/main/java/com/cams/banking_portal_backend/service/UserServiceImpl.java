package com.cams.banking_portal_backend.service;


import com.cams.banking_portal_backend.dto.CreateUserRequest;
import com.cams.banking_portal_backend.dto.LoginRequest;
import com.cams.banking_portal_backend.dto.RegisterRequest;
import com.cams.banking_portal_backend.dto.UserDto;
import com.cams.banking_portal_backend.entity.Role;
import com.cams.banking_portal_backend.entity.User;
import com.cams.banking_portal_backend.exception.UserNotFoundException;
import com.cams.banking_portal_backend.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepo;
    private final PasswordEncoder encoder = new BCryptPasswordEncoder();

    public UserServiceImpl(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    @Override
    public UserDto registerUser(RegisterRequest request) {
        if (userRepo.findByEmail(request.email()).isPresent()) {
            throw new IllegalArgumentException("Email already exists: " + request.email());
        }

        User u = new User();
        u.setName(request.name());
        u.setEmail(request.email());
        u.setPassword(encoder.encode(request.password()));
        u.setRole(Role.USER);

        userRepo.save(u);
        return new UserDto(u.getId(), u.getName(), u.getEmail(), u.getRole());
    }

    @Override
    public UserDto loginUser(LoginRequest request) {
        User u = userRepo.findByEmail(request.email())
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));
        if (!encoder.matches(request.password(), u.getPassword())) {
            throw new IllegalArgumentException("Invalid credentials");
        }
        return new UserDto(u.getId(), u.getName(), u.getEmail(), u.getRole());
    }

    @Override
    public UserDto createUser(CreateUserRequest request) {
        if (userRepo.findByEmail(request.email()).isPresent()) {
            throw new IllegalArgumentException("Email already exists: " + request.email());
        }

        User u = new User();
        u.setName(request.name());
        u.setEmail(request.email());
        u.setPassword(encoder.encode(request.password()));
        u.setRole(request.role() != null ? request.role() : Role.USER);

        userRepo.save(u);
        return new UserDto(u.getId(), u.getName(), u.getEmail(), u.getRole());
    }

    @Override
    public List<UserDto> getAllUsers() {
        return userRepo.findAll().stream()
                .map(u -> new UserDto(u.getId(), u.getName(), u.getEmail(), u.getRole()))
                .toList();
    }

    @Override
    public UserDto updateUserRole(Long id, Role role) {
        User u = userRepo.findById(id).orElseThrow(() -> new UserNotFoundException(id));
        u.setRole(role);
        userRepo.save(u);
        return new UserDto(u.getId(), u.getName(), u.getEmail(), u.getRole());
    }

    @Override
    public void deleteUser(Long id) {
        if (!userRepo.existsById(id)) throw new UserNotFoundException(id);
        userRepo.deleteById(id);
    }
}
