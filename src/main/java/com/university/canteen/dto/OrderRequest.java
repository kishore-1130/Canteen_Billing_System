package com.university.canteen.dto;

import java.util.Map;

public class OrderRequest {
    private String collegeId;
    private Map<Integer, Integer> items;
    private String paymentMethod; // New field for professional tracking

    public OrderRequest() {}

    // Getters and Setters for College ID
    public String getCollegeId() { 
        return collegeId; 
    }
    public void setCollegeId(String collegeId) { 
        this.collegeId = collegeId; 
    }

    // Getters and Setters for Items Map
    public Map<Integer, Integer> getItems() { 
        return items; 
    }
    public void setItems(Map<Integer, Integer> items) { 
        this.items = items; 
    }

    // NEW: Getters and Setters for Payment Method
    public String getPaymentMethod() { 
        return paymentMethod; 
    }
    public void setPaymentMethod(String paymentMethod) { 
        this.paymentMethod = paymentMethod; 
    }
}