package com.cams.banking_portal_backend.controller;

import com.cams.banking_portal_backend.dto.TransactionDto;
import com.cams.banking_portal_backend.dto.TransferRequest;
import com.cams.banking_portal_backend.service.TransactionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {
    private final TransactionService txService;
    public TransactionController(TransactionService txService) { this.txService = txService; }

    @PostMapping("/transfer")
    public ResponseEntity<Void> transfer(@RequestBody TransferRequest req) {
        txService.transfer(req); return ResponseEntity.ok().build();
    }

    @GetMapping
    public List<TransactionDto> list(@RequestParam Long accountId) {
        return txService.getTransactions(accountId);
    }
}

