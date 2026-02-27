package com.university.canteen.controller;

import com.university.canteen.service.AIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
public class AIController {

    @Autowired
    private AIService aiService;

    @GetMapping("/recommend")
    public String askAI(@RequestParam String query) {
        return aiService.getAIRecommendation(query);
    }
}