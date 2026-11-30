package com.example.demo.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/home")
@CrossOrigin(origins = "http://localhost:5173")
public class HomeController {

    @GetMapping("/status")
    public Map<String, Object> status() {
        return Map.of(
                "message", "Home dashboard is ready",
                "availableOptions", new String[]{"applyLeave", "leaveBalance", "myTeamLeave"}
        );
    }
}
