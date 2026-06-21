package com.example.landingpage.repository;

import com.example.landingpage.model.OrderRequestEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRequestRepository extends JpaRepository<OrderRequestEntity, Long> {
}
