package com.cams.banking_portal_backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name="accounts")
@Data
public class Account {
    @Id @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false, unique=true)
    private String accountNumber;

    @Column(nullable=false)
    private Double balance = 0.0;

    @ManyToOne(optional=false) @JoinColumn(name="user_id")
    private User user;
}

