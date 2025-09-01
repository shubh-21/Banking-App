package com.cams.banking_portal_backend.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name="transactions")
@Data
public class Transaction {
    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false)
    private String type; // TRANSFER

    @Column(nullable=false)
    private Double amount;

    @Column(nullable=false)
    private LocalDateTime timestamp = LocalDateTime.now();

    @ManyToOne @JoinColumn(name="from_account_id")
    private Account fromAccount;

    @ManyToOne @JoinColumn(name="to_account_id")
    private Account toAccount;

    private String note;
}
