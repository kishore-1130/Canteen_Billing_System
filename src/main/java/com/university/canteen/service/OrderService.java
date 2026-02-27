package com.university.canteen.service;

import com.university.canteen.dto.OrderRequest;
import com.university.canteen.model.*;
import com.university.canteen.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class OrderService {
    @Autowired private UserRepository userRepository;
    @Autowired private TimeSlotRepository timeSlotRepository;
    @Autowired private MenuItemRepository menuItemRepository;
    @Autowired private OrderRepository orderRepository;

    /**
     * Professional Order Placement
     * Handles student validation, dynamic price calculation, and transaction tracking.
     */
    public Order placeOrder(OrderRequest request) {
        // 1. Validate User
        User user = userRepository.findByCollegeId(request.getCollegeId())
                .orElseThrow(() -> new RuntimeException("Error: Invalid Student ID."));

        // 2. Fetch Time Slot
        TimeSlot slot = timeSlotRepository.findBySlotName(user.getAssignedBatch())
                .orElseThrow(() -> new RuntimeException("Error: Batch configuration missing."));

        // 3. Calculate Total Price dynamically from Database
        BigDecimal total = BigDecimal.ZERO;
        for (Map.Entry<Integer, Integer> entry : request.getItems().entrySet()) {
            MenuItem item = menuItemRepository.findById(entry.getKey())
                    .orElseThrow(() -> new RuntimeException("Error: Menu item ID " + entry.getKey() + " not found."));
            total = total.add(item.getPrice().multiply(new BigDecimal(entry.getValue())));
        }

        // 4. Create Professional Order Object
        Order order = new Order();
        order.setUserId(user.getUserId());
        order.setSlotId(slot.getSlotId());
        order.setTotalAmount(total);
        order.setOrderTimestamp(LocalDateTime.now());
        order.setOrderDay(LocalDate.now().getDayOfWeek().name());
        
        // Setting Payment Details
        order.setStatus("PAID");
        order.setPaymentMethod(request.getPaymentMethod() != null ? request.getPaymentMethod() : "UPI");

        // Generate a unique, professional Transaction ID (e.g., ZORO-A1B2C3D4)
        String uniqueTxnId = "ZORO-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        order.setTransactionId(uniqueTxnId);

        return orderRepository.save(order);
    }

    /**
     * Admin Support: Fetch full transaction history
     */
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
}