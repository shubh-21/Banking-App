package com.cams.banking_portal_backend.service;

import com.cams.banking_portal_backend.dto.AccountCreateRequest;
import com.cams.banking_portal_backend.dto.AccountDto;

import java.util.List;

public interface AccountService {
    List<AccountDto> getUserAccounts(Long userId);
    List<AccountDto> getAllAccounts();
    AccountDto getAccount(Long id);
    AccountDto updateBalance(Long id, Double amount);
    void deleteAccount(Long id);
    AccountDto createAccount(Long userId, AccountCreateRequest request);
    AccountDto getAccountById(Long id);
    List<AccountDto> getAccountsByUser(Long userId);
}
