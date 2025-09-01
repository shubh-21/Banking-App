package com.cams.banking_portal_backend.service;

import com.cams.banking_portal_backend.dto.CreateUserRequest;
import com.cams.banking_portal_backend.dto.LoginRequest;
import com.cams.banking_portal_backend.dto.RegisterRequest;
import com.cams.banking_portal_backend.dto.UserDto;
import com.cams.banking_portal_backend.entity.Role;

import java.util.List;

public interface UserService {
    UserDto registerUser(RegisterRequest req);
    UserDto loginUser(LoginRequest req);
    UserDto createUser(CreateUserRequest req);
    List<UserDto> getAllUsers();
    UserDto updateUserRole(Long id, Role role);
    void deleteUser(Long id);
}

