package com.cams.banking_portal_backend.service;


import com.cams.banking_portal_backend.dto.TransactionDto;
import com.cams.banking_portal_backend.dto.TransferRequest;
import com.cams.banking_portal_backend.entity.Account;
import com.cams.banking_portal_backend.entity.Transaction;
import com.cams.banking_portal_backend.exception.AccountNotFoundException;
import com.cams.banking_portal_backend.exception.InsufficientFundsException;
import com.cams.banking_portal_backend.exception.UnauthorizedAccessException;
import com.cams.banking_portal_backend.exception.ValidationException;
import com.cams.banking_portal_backend.repository.AccountRepository;
import com.cams.banking_portal_backend.repository.TransactionRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TransactionServiceImpl implements TransactionService {
    private final AccountRepository accountRepo;
    private final TransactionRepository txRepo;

    public TransactionServiceImpl(AccountRepository accountRepo, TransactionRepository txRepo) {
        this.accountRepo = accountRepo;
        this.txRepo = txRepo;
    }

    @Override
    @Transactional
    public void transfer(TransferRequest req) {
        if (req.amount() == null || req.amount() <= 0) {
            throw new ValidationException("Amount must be greater than 0");
        }
        if (req.fromAccountId().equals(req.toAccountId())) {
            throw new ValidationException("From and To accounts cannot be the same");
        }

        Account from = accountRepo.findById(req.fromAccountId())
                .orElseThrow(() -> new AccountNotFoundException(req.fromAccountId()));
        Account to = accountRepo.findById(req.toAccountId())
                .orElseThrow(() -> new AccountNotFoundException(req.toAccountId()));

        // ✅ Prevent overdraft
        if (from.getBalance() < req.amount()) {
            throw new ValidationException("Insufficient funds in account: " + from.getId());
        }

        // ✅ Update balances safely
        double newFromBalance = from.getBalance() - req.amount();
        double newToBalance = to.getBalance() + req.amount();

        if (newFromBalance < 0) {
            throw new ValidationException("Transaction would result in negative balance");
        }

        from.setBalance(newFromBalance);
        to.setBalance(newToBalance);

        accountRepo.save(from);
        accountRepo.save(to);

        Transaction tx = new Transaction();
        tx.setType("TRANSFER");
        tx.setAmount(req.amount());
        tx.setNote(req.note());
        tx.setFromAccount(from);
        tx.setToAccount(to);
        tx.setTimestamp(LocalDateTime.now());

        txRepo.save(tx);
    }

    @Override
    public List<TransactionDto> getTransactions(Long accountId) {
        return txRepo.findAll().stream()
                .filter(t -> (t.getFromAccount() != null && t.getFromAccount().getId().equals(accountId)) ||
                        (t.getToAccount() != null && t.getToAccount().getId().equals(accountId)))
                .map(t -> new TransactionDto(
                        t.getId(), t.getType(), t.getAmount(), t.getNote(),
                        t.getFromAccount() != null ? t.getFromAccount().getId() : null,
                        t.getToAccount() != null ? t.getToAccount().getId() : null,
                        t.getTimestamp()
                ))
                .toList();
    }

    @Override
    public List<TransactionDto> getAllTransactions() {
        return txRepo.findAll().stream()
                .map(t -> new TransactionDto(
                        t.getId(), t.getType(), t.getAmount(), t.getNote(),
                        t.getFromAccount() != null ? t.getFromAccount().getId() : null,
                        t.getToAccount() != null ? t.getToAccount().getId() : null,
                        t.getTimestamp()
                ))
                .toList();
    }
}

