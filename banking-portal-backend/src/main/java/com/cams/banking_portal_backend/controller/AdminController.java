package com.cams.banking_portal_backend.controller;

import com.cams.banking_portal_backend.dto.AccountDto;
import com.cams.banking_portal_backend.dto.CreateUserRequest;
import com.cams.banking_portal_backend.dto.TransactionDto;
import com.cams.banking_portal_backend.dto.UserDto;
import com.cams.banking_portal_backend.entity.Role;
import com.cams.banking_portal_backend.service.AccountService;
import com.cams.banking_portal_backend.service.TransactionService;
import com.cams.banking_portal_backend.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final UserService userService;
    private final AccountService accountService;
    private final TransactionService transactionService;

    public AdminController(UserService us, AccountService as, TransactionService ts) {
        this.userService = us; this.accountService = as; this.transactionService = ts;
    }

    // Manage Users
    @PostMapping("/users")
    public UserDto create(@RequestBody CreateUserRequest req) {
        return userService.createUser(req);
    }

    @GetMapping("/users")
    public List<UserDto> listUsers() {
        return userService.getAllUsers();
    }

    @PutMapping("/users/{id}/role")
    public UserDto updateRole(@PathVariable Long id, @RequestParam Role role) {
        return userService.updateUserRole(id, role);
    }

    @DeleteMapping("/users/{id}")
    public void delete(@PathVariable Long id) {
        userService.deleteUser(id);
    }

    // Manage Accounts
    @GetMapping("/accounts") public List<AccountDto> listAccounts() {
        return accountService.getAllAccounts();
    }

    // Transactions
    @GetMapping("/transactions") public List<TransactionDto> listTx() {
        return transactionService.getAllTransactions();
    }
}


