package com.cams.banking_portal_backend.service;

import com.cams.banking_portal_backend.dto.TransactionDto;
import com.cams.banking_portal_backend.dto.TransferRequest;

import java.util.List;

public interface TransactionService {
    void transfer(TransferRequest req);
    List<TransactionDto> getTransactions(Long accountId);
    List<TransactionDto> getAllTransactions();
}
