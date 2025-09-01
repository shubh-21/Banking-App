package com.cams.banking_portal_backend.repository;

import com.cams.banking_portal_backend.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction,Long> {
    @Query("select t from Transaction t where t.fromAccount.id=:acc or t.toAccount.id=:acc order by t.timestamp desc")
    List<Transaction> findForAccount(@Param("acc") Long accountId);
}
