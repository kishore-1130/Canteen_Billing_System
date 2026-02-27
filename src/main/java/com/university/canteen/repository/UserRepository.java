package com.university.canteen.repository;

import com.university.canteen.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Integer> {
    
    // Used for Student Login and Password Reset (Register Number)
    Optional<User> findByCollegeId(String collegeId);

    // NEW: Used for Staff Login (Mobile Number)
    Optional<User> findByPhoneNumber(String phoneNumber);

    // NEW: Useful for checking if an account already exists during Registration
    boolean existsByCollegeId(String collegeId);
}