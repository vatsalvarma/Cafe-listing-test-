package com.vasavi.cafe.repository;

import com.vasavi.cafe.entity.Lead;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LeadRepository extends JpaRepository<Lead, Long> {
    List<Lead> findByListingSellerId(Long sellerId);
    List<Lead> findByBuyerId(Long buyerId);
}
