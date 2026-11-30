const API_URL = 'http://localhost:8080/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  return response.json();
}

export function registerUser(user) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(user)
  });
}

export function loginUser(credentials) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  });
}

export function forgotPassword(email) {
  return request('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email })
  });
}

export function applyLeave(leaveData) {
  return request('/leave/request', {
    method: 'POST',
    body: JSON.stringify(leaveData)
  });
}

export function getLeaveHistory(userId) {
  return request(`/leave/history/${userId}`);
}

export function getLeaveBalance(userId) {
  return request(`/leave/balance/${userId}`);
}

export function getTeamLeaves(managerId, employeeName = '') {
  const query = employeeName ? `?employeeName=${encodeURIComponent(employeeName)}` : '';
  return request(`/leave/team/${managerId}${query}`);
}

export function updateLeaveStatus(requestId, statusUpdate) {
  return request(`/leave/request/${requestId}/status`, {
    method: 'PUT',
    body: JSON.stringify(statusUpdate)
  });
}
