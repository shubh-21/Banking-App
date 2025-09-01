package com.cams.banking_portal_backend.dto;

import com.cams.banking_portal_backend.entity.Role;

public record CreateUserRequest(String name, String email, String password, Role role) {
}
