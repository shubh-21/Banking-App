package com.cams.banking_portal_backend.dto;

public record TransferRequest(Long fromAccountId, Long toAccountId, Double amount, String note) {
}
