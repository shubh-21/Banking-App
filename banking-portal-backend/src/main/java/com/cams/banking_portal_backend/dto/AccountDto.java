package com.cams.banking_portal_backend.dto;

public record AccountDto(Long id, String accountNumber, Double balance, Long userId) {
}
