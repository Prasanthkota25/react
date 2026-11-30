package com.example.demo.dto;

public class LeaveStatusUpdateRequest {
    private Long managerId;
    private String action;

    public Long getManagerId() {
        return managerId;
    }

    public void setManagerId(Long managerId) {
        this.managerId = managerId;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }
}
