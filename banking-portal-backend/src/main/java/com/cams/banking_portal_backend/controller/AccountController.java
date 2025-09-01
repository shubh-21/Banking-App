package com.cams.banking_portal_backend.controller;

import com.cams.banking_portal_backend.dto.AccountCreateRequest;
import com.cams.banking_portal_backend.dto.AccountDto;
import com.cams.banking_portal_backend.service.AccountService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {
    private final AccountService accountService;
    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @GetMapping
    public List<AccountDto> list(@RequestParam Long userId) {
        return accountService.getUserAccounts(userId);
    }

    @GetMapping("/{id}")
    public AccountDto one(@PathVariable Long id) {
        return accountService.getAccount(id);
    }

    // Create new account for a given user
    @PostMapping("/user/{userId}")
    public AccountDto createAccount(@PathVariable Long userId, @RequestBody AccountCreateRequest request) {
        return accountService.createAccount(userId, request);
    }


    // Get all accounts of a user
    @GetMapping("/user/{userId}")
    public List<AccountDto> getUserAccounts(@PathVariable Long userId) {
        return accountService.getAccountsByUser(userId);
    }

}

