package com.cams.banking_portal_backend.dto;

import java.time.LocalDateTime;

public record TransactionDto(Long id, String type, Double amount, String note,
                             Long fromAccountId, Long toAccountId, LocalDateTime timestamp) {
}
