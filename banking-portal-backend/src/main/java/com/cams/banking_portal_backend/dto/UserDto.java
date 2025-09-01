package com.cams.banking_portal_backend.dto;

import com.cams.banking_portal_backend.entity.Role;

public record UserDto(Long id, String name, String email, Role role) {
}
