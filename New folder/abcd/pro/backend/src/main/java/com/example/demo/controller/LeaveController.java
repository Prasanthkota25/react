package com.example.demo.controller;

import com.example.demo.dto.LeaveRequestDto;
import com.example.demo.dto.LeaveStatusUpdateRequest;
import com.example.demo.entity.LeaveRequest;
import com.example.demo.entity.User;
import com.example.demo.service.LeaveService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leave")
@CrossOrigin(origins = "http://localhost:5173")
public class LeaveController {
    private final LeaveService leaveService;

    public LeaveController(LeaveService leaveService) {
        this.leaveService = leaveService;
    }

    @PostMapping("/request")
    public LeaveRequest submitLeaveRequest(@RequestBody LeaveRequestDto requestDto) {
        return leaveService.createRequest(requestDto);
    }

    @GetMapping("/history/{userId}")
    public List<LeaveRequest> getLeaveHistory(@PathVariable Long userId) {
        return leaveService.getRequestsForUser(userId);
    }

    @GetMapping("/team/{managerId}")
    public List<LeaveRequest> getTeamLeaves(@PathVariable Long managerId,
                                            @RequestParam(required = false) String employeeName) {
        return leaveService.getRequestsForManager(managerId, employeeName);
    }

    @PutMapping("/request/{requestId}/status")
    public String updateLeaveStatus(@PathVariable Long requestId, @RequestBody LeaveStatusUpdateRequest request) {
        return leaveService.updateRequestStatus(requestId, request);
    }

    @GetMapping("/balance/{userId}")
    public User getLeaveBalance(@PathVariable Long userId) {
        return leaveService.getLeaveBalance(userId);
    }
}
