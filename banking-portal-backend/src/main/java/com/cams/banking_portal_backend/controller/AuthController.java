package com.cams.banking_portal_backend.controller;

import com.cams.banking_portal_backend.dto.LoginRequest;
import com.cams.banking_portal_backend.dto.RegisterRequest;
import com.cams.banking_portal_backend.dto.UserDto;
import com.cams.banking_portal_backend.service.UserService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserService userService;
    public AuthController(UserService userService) { this.userService = userService; }

    @PostMapping("/register")
    public UserDto register(@RequestBody RegisterRequest req) {
        return userService.registerUser(req);
    }
    @PostMapping("/login")
    public UserDto login(@RequestBody LoginRequest req) {
        return userService.loginUser(req);
    }





}

