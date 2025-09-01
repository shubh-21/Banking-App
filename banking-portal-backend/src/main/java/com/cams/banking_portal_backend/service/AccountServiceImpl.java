package com.cams.banking_portal_backend.service;

import com.cams.banking_portal_backend.dto.AccountCreateRequest;
import com.cams.banking_portal_backend.dto.AccountDto;
import com.cams.banking_portal_backend.entity.Account;
import com.cams.banking_portal_backend.entity.User;
import com.cams.banking_portal_backend.exception.AccountNotFoundException;
import com.cams.banking_portal_backend.repository.AccountRepository;
import com.cams.banking_portal_backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AccountServiceImpl implements AccountService {
    private final AccountRepository accountRepo;
    private final UserRepository userRepo;

    public AccountServiceImpl(AccountRepository accountRepo,UserRepository userRepo)
    {
        this.accountRepo = accountRepo;
        this.userRepo = userRepo;
    }

    @Override
    public List<AccountDto> getUserAccounts(Long userId) {
        return accountRepo.findByUserId(userId).stream()
                .map(a -> new AccountDto(a.getId(), a.getAccountNumber(), a.getBalance(), a.getUser().getId()))
                .toList();
    }

    @Override
    public List<AccountDto> getAllAccounts() {
        return accountRepo.findAll().stream()
                .map(a -> new AccountDto(a.getId(), a.getAccountNumber(), a.getBalance(), a.getUser().getId()))
                .toList();
    }

    @Override
    public AccountDto getAccount(Long id) {
        Account a = accountRepo.findById(id).orElseThrow(() -> new AccountNotFoundException(id));
        return new AccountDto(a.getId(), a.getAccountNumber(), a.getBalance(), a.getUser().getId());
    }

    @Override
    public AccountDto updateBalance(Long id, Double amount) {
        Account a = accountRepo.findById(id).orElseThrow(() -> new AccountNotFoundException(id));
        a.setBalance(amount);
        accountRepo.save(a);
        return new AccountDto(a.getId(), a.getAccountNumber(), a.getBalance(), a.getUser().getId());
    }

    @Override
    public void deleteAccount(Long id) {
        if (!accountRepo.existsById(id)) throw new AccountNotFoundException(id);
        accountRepo.deleteById(id);
    }

    @Override
    public AccountDto createAccount(Long userId, AccountCreateRequest request) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Account account = new Account();
        account.setUser(user);
        account.setBalance(request.initialDeposit() != null ? request.initialDeposit() : 0.0);
        account.setAccountNumber("AC" + System.currentTimeMillis());

        Account saved = accountRepo.save(account);

        return new AccountDto(saved.getId(), saved.getAccountNumber(), saved.getBalance(), user.getId());
    }

    @Override
    public AccountDto getAccountById(Long id) {
        Account account = accountRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        return new AccountDto(account.getId(), account.getAccountNumber(), account.getBalance(), account.getUser().getId());
    }

    @Override
    public List<AccountDto> getAccountsByUser(Long userId) {
        return accountRepo.findByUserId(userId).stream()
                .map(acc -> new AccountDto(acc.getId(), acc.getAccountNumber(), acc.getBalance(), acc.getUser().getId()))
                .toList();
    }


}

