package com.university.canteen.controller;

import com.university.canteen.model.User;
import com.university.canteen.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, Object> request) {
        // Robustly check the boolean flag from React
        Object isStaffObj = request.get("isStaff");
        boolean isStaffRequest = isStaffObj != null && isStaffObj.toString().equals("true");
        
        String identifier = (String) request.get("collegeId"); 

        if (isStaffRequest) {
            // Staff lookup by Mobile Number
            return userRepository.findByPhoneNumber(identifier)
                .map(user -> {
                    if (user.getIsStaff() != null && user.getIsStaff()) return ResponseEntity.ok(user);
                    else return ResponseEntity.status(403).body("Error: Not authorized as staff.");
                })
                .orElse(ResponseEntity.status(404).body("Error: Mobile number not found."));
        } else {
            // Student lookup by Register Number
            String password = (String) request.get("password");
            return userRepository.findByCollegeId(identifier)
                .map(user -> {
                    if (user.getPassword() != null && user.getPassword().equals(password)) return ResponseEntity.ok(user);
                    else return ResponseEntity.status(401).body("Error: Invalid password.");
                })
                .orElse(ResponseEntity.status(404).body("Error: User not found."));
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userRepository.existsByCollegeId(user.getCollegeId())) {
            return ResponseEntity.badRequest().body("Error: Already registered!");
        }
//        user.setIsStaff(false);
//        user.setRole("STUDENT");
        return ResponseEntity.ok(userRepository.save(user));
    }

    @PutMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {
        return userRepository.findByCollegeId(request.get("collegeId"))
            .map(user -> {
                user.setPassword(request.get("newPassword"));
                userRepository.save(user);
                return ResponseEntity.ok("Success");
            })
            .orElse(ResponseEntity.status(404).body("User not found"));
    }
}