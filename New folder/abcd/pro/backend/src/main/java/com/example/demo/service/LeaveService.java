package com.example.demo.service;

import com.example.demo.dto.LeaveRequestDto;
import com.example.demo.dto.LeaveStatusUpdateRequest;
import com.example.demo.entity.LeaveRequest;
import com.example.demo.entity.User;
import com.example.demo.repository.LeaveRequestRepository;
import com.example.demo.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
public class LeaveService {
    private final LeaveRequestRepository leaveRequestRepository;
    private final UserRepository userRepository;

    public LeaveService(LeaveRequestRepository leaveRequestRepository, UserRepository userRepository) {
        this.leaveRequestRepository = leaveRequestRepository;
        this.userRepository = userRepository;
    }

    public LeaveRequest createRequest(LeaveRequestDto dto) {
        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new IllegalArgumentException("User not found."));

        LeaveRequest request = new LeaveRequest();
        request.setRequesterId(user.getId());
        request.setManagerId(user.getManagerId());
        request.setLeaveType(dto.getLeaveType());
        request.setStartDate(LocalDate.parse(dto.getStartDate()));
        request.setEndDate(LocalDate.parse(dto.getEndDate()));
        request.setReason(dto.getReason());
        request.setStatus("PENDING");
        request.setCreatedAt(LocalDateTime.now());
        return leaveRequestRepository.save(request);
    }

    public List<LeaveRequest> getRequestsForUser(Long userId) {
        return leaveRequestRepository.findByRequesterIdOrderByCreatedAtDesc(userId).stream()
                .map(this::enrichRequesterName)
                .toList();
    }

    public List<LeaveRequest> getRequestsForManager(Long managerId) {
        return getRequestsForManager(managerId, null);
    }

    public List<LeaveRequest> getRequestsForManager(Long managerId, String employeeName) {
        return leaveRequestRepository.findByManagerIdOrderByCreatedAtDesc(managerId).stream()
                .map(this::enrichRequesterName)
                .filter(request -> {
                    if (employeeName == null || employeeName.isBlank()) {
                        return true;
                    }
                    return request.getRequesterName() != null && request.getRequesterName().toLowerCase().contains(employeeName.toLowerCase());
                })
                .toList();
    }

    private LeaveRequest enrichRequesterName(LeaveRequest request) {
        userRepository.findById(request.getRequesterId()).ifPresent(user -> request.setRequesterName(user.getName()));
        return request;
    }

    public String updateRequestStatus(Long requestId, LeaveStatusUpdateRequest request) {
        LeaveRequest leaveRequest = leaveRequestRepository.findById(requestId)
                .orElseThrow(() -> new IllegalArgumentException("Leave request not found."));

        if (!request.getManagerId().equals(leaveRequest.getManagerId())) {
            return "Only the assigned manager can update this request.";
        }

        if (!"PENDING".equals(leaveRequest.getStatus())) {
            return "Request already processed.";
        }

        if (!"APPROVE".equalsIgnoreCase(request.getAction()) && !"REJECT".equalsIgnoreCase(request.getAction())) {
            return "Invalid action.";
        }

        if ("APPROVE".equalsIgnoreCase(request.getAction())) {
            Optional<User> optionalRequester = userRepository.findById(leaveRequest.getRequesterId());
            if (optionalRequester.isEmpty()) {
                return "Requester not found.";
            }
            User requester = optionalRequester.get();
            long days = ChronoUnit.DAYS.between(leaveRequest.getStartDate(), leaveRequest.getEndDate()) + 1;
            if (days < 1) {
                return "Invalid leave dates.";
            }
            boolean enoughBalance = switch (leaveRequest.getLeaveType()) {
                case "PAID" -> requester.getPaidLeaveBalance() >= days;
                case "SICK" -> requester.getSickLeaveBalance() >= days;
                case "CASUAL" -> requester.getCasualLeaveBalance() >= days;
                default -> false;
            };
            if (!enoughBalance) {
                return "Not enough leave balance for approval.";
            }
            switch (leaveRequest.getLeaveType()) {
                case "PAID" -> requester.setPaidLeaveBalance((int) (requester.getPaidLeaveBalance() - days));
                case "SICK" -> requester.setSickLeaveBalance((int) (requester.getSickLeaveBalance() - days));
                case "CASUAL" -> requester.setCasualLeaveBalance((int) (requester.getCasualLeaveBalance() - days));
            }
            userRepository.save(requester);
            leaveRequest.setStatus("APPROVED");
        } else {
            leaveRequest.setStatus("REJECTED");
        }

        leaveRequestRepository.save(leaveRequest);
        return "Request " + leaveRequest.getStatus().toLowerCase() + ".";
    }

    public User getLeaveBalance(Long userId) {
        return userRepository.findById(userId).orElseThrow(() -> new IllegalArgumentException("User not found."));
    }
}
