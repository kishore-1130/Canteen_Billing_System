package com.university.canteen.controller;

import com.university.canteen.dto.OrderRequest;
import com.university.canteen.model.Order;
import com.university.canteen.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*") // Allows your React app on port 3000 to communicate with this API
public class OrderController {
    
    @Autowired 
    private OrderService orderService;

    /**
     * Endpoint for students to place a new order.
     * The logic handles user validation, price calculation, and status assignment.
     */
    @PostMapping("/place")
    public ResponseEntity<?> placeOrder(@RequestBody OrderRequest request) {
        try {
            Order order = orderService.placeOrder(request);
            return ResponseEntity.ok(order);
        } catch (RuntimeException e) {
            // Catches errors like "Invalid Student ID" or "Batch configuration missing"
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    /**
     * NEW: Endpoint for the Admin Dashboard.
     * Fetches all orders from the database to calculate total revenue and view logs.
     */
    @GetMapping("/all")
    public ResponseEntity<List<Order>> getAllOrders() {
        try {
            List<Order> orders = orderService.getAllOrders();
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}