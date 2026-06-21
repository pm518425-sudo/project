package com.example.landingpage.service;

import com.example.landingpage.dto.OrderRequest;
import com.example.landingpage.dto.OrderResponse;
import com.example.landingpage.model.OrderRequestEntity;
import com.example.landingpage.repository.OrderRequestRepository;
import java.time.Instant;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {

    private final OrderRequestRepository orderRequestRepository;

    public OrderService(OrderRequestRepository orderRequestRepository) {
        this.orderRequestRepository = orderRequestRepository;
    }

    @Transactional
    public OrderResponse createOrder(OrderRequest request) {
        OrderRequestEntity entity = new OrderRequestEntity();
        entity.setFullName(request.fullName().trim());
        entity.setPhone(request.phone().trim());
        entity.setCity(request.city().trim());
        entity.setPackageName(request.packageName().trim());
        entity.setCreatedAt(Instant.now());

        OrderRequestEntity saved = orderRequestRepository.save(entity);

        return new OrderResponse(saved.getId(), "تم إرسال طلبك بنجاح. سنتواصل معك قريباً.");
    }
}
