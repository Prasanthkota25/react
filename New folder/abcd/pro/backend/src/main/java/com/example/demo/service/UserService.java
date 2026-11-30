package com.example.demo.service;

import com.example.demo.dto.AuthRequest;
import com.example.demo.dto.AuthResponse;
import com.example.demo.dto.ForgotPasswordRequest;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    private final UserRepository repository;

    public UserService(UserRepository repository) {
        this.repository = repository;
    }

    public AuthResponse register(AuthRequest request) {
        Optional<User> existing = repository.findByEmail(request.getEmail());
        if (existing.isPresent()) {
            return new AuthResponse(false, "Email already registered.");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setRole("EMPLOYEE");
        repository.save(user);

        AuthResponse response = new AuthResponse(true, "Registration successful.");
        response.setUserId(user.getId());
        response.setUserName(user.getName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());
        response.setManagerId(user.getManagerId());
        response.setPaidLeaveBalance(user.getPaidLeaveBalance());
        response.setSickLeaveBalance(user.getSickLeaveBalance());
        response.setCasualLeaveBalance(user.getCasualLeaveBalance());
        return response;
    }

    public AuthResponse login(AuthRequest request) {
        Optional<User> existing = repository.findByEmail(request.getEmail());
        if (existing.isEmpty()) {
            return new AuthResponse(false, "Invalid email or password.");
        }

        User user = existing.get();
        if (!user.getPassword().equals(request.getPassword())) {
            return new AuthResponse(false, "Invalid email or password.");
        }

        AuthResponse response = new AuthResponse(true, "Login successful.");
        response.setUserId(user.getId());
        response.setUserName(user.getName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());
        response.setManagerId(user.getManagerId());
        response.setPaidLeaveBalance(user.getPaidLeaveBalance());
        response.setSickLeaveBalance(user.getSickLeaveBalance());
        response.setCasualLeaveBalance(user.getCasualLeaveBalance());
        return response;
    }

    public AuthResponse forgotPassword(ForgotPasswordRequest request) {
        Optional<User> user = repository.findByEmail(request.getEmail());
        if (user.isEmpty()) {
            return new AuthResponse(true, "If your email exists, instructions have been sent.");
        }
        return new AuthResponse(true, "Password reset link sent to " + request.getEmail());
    }
}
