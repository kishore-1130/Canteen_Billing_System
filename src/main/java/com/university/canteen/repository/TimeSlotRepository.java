package com.university.canteen.repository;

import com.university.canteen.model.TimeSlot;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface TimeSlotRepository extends JpaRepository<TimeSlot, Integer> {
    
    // This allows OrderService to find a slot using user.getAssignedBatch()
    Optional<TimeSlot> findBySlotName(String slotName);
}