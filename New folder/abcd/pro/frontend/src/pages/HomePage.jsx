import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { applyLeave, getLeaveBalance, getLeaveHistory, getTeamLeaves, updateLeaveStatus } from '../api/api';

const options = [
  { key: 'applyLeave', label: 'Apply Leave', description: 'Submit a new leave request.' },
  { key: 'leaveBalance', label: 'Leave Balance', description: 'Review your current leave balance.' },
  { key: 'myTeamLeave', label: 'My Team Leave', description: 'See your team leave schedule.' }
];

export default function HomePage() {
  const user = useMemo(() => {
    const stored = sessionStorage.getItem('leaveAppUser');
    return stored ? JSON.parse(stored) : null;
  }, []);
  const navigate = useNavigate();
  const [selected, setSelected] = useState('applyLeave');
  const [history, setHistory] = useState([]);
  const [teamLeaves, setTeamLeaves] = useState([]);
  const [teamFilter, setTeamFilter] = useState('');
  const [balance, setBalance] = useState({ paidLeaveBalance: 0, sickLeaveBalance: 0, casualLeaveBalance: 0 });
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [leaveForm, setLeaveForm] = useState({ leaveType: 'PAID', startDate: '', endDate: '', reason: '' });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchData(teamFilter);
  }, [navigate, user]);

  const fetchData = async (filter = '') => {
    try {
      const historyData = await getLeaveHistory(user.id);
      setHistory(historyData || []);
      const balanceData = await getLeaveBalance(user.id);
      setBalance({
        paidLeaveBalance: balanceData.paidLeaveBalance,
        sickLeaveBalance: balanceData.sickLeaveBalance,
        casualLeaveBalance: balanceData.casualLeaveBalance
      });
      if (user.role === 'MANAGER') {
        const teamData = await getTeamLeaves(user.id, filter);
        setTeamLeaves(teamData || []);
      }
    } catch (error) {
      console.error(error);
      setStatusMessage('Unable to load leave data.');
    }
  };

  const handleFormChange = (event) => {
    setLeaveForm({ ...leaveForm, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      await applyLeave({
        userId: user.id,
        leaveType: leaveForm.leaveType,
        startDate: leaveForm.startDate,
        endDate: leaveForm.endDate,
        reason: leaveForm.reason
      });
      setMessage('Leave request submitted successfully.');
      setLeaveForm({ leaveType: 'PAID', startDate: '', endDate: '', reason: '' });
      fetchData();
    } catch (error) {
      console.error(error);
      setMessage('Failed to submit leave request.');
    }
  };

  const handleStatusUpdate = async (requestId, action) => {
    setStatusMessage('');
    try {
      const response = await updateLeaveStatus(requestId, { managerId: user.id, action });
      setStatusMessage(response);
      fetchData(teamFilter);
    } catch (error) {
      console.error(error);
      setStatusMessage('Unable to update request status.');
    }
  };

  const handleTeamFilterChange = async (event) => {
    const value = event.target.value;
    setTeamFilter(value);
    if (user.role === 'MANAGER') {
      const teamData = await getTeamLeaves(user.id, value);
      setTeamLeaves(teamData || []);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="app-shell">
      <div className="home-top">
        <div className="summary-card">
          <h2>Welcome, {user.name}</h2>
          <p>Role: {user.role}</p>
          <p>Manager ID: {user.managerId || 'Not assigned'}</p>
        </div>
        <button
          className="secondary"
          onClick={() => {
            sessionStorage.removeItem('leaveAppUser');
            navigate('/login');
          }}
        >
          Logout
        </button>
      </div>

      <div className="dashboard-grid">
        <aside className="sidebar">
          <h2>HR Details</h2>
          <p>Contact HR for attendance, leave policies, and payroll support.</p>
          <ul>
            <li>HR email: hr@example.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Working hours: 9am - 6pm</li>
          </ul>
          <h2>Popular Links</h2>
          <ul>
            <li>Policy documents</li>
            <li>Shift scheduler</li>
            <li>Upcoming holidays</li>
          </ul>
        </aside>

        <section className="center-panel">
          <div className="card">
            <h2>Main Leave Actions</h2>
            <p>Choose a view for your personal leave workflow.</p>
            <div className="link-row">
              {options.map((option) => (
                <button key={option.key} className="option-button" onClick={() => setSelected(option.key)}>
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {selected === 'applyLeave' && (
            <div className="card">
              <h3>Apply Leave</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Leave type</label>
                  <select name="leaveType" value={leaveForm.leaveType} onChange={handleFormChange}>
                    <option value="PAID">Paid leave</option>
                    <option value="SICK">Sick leave</option>
                    <option value="CASUAL">Casual leave</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Start date</label>
                  <input name="startDate" type="date" value={leaveForm.startDate} onChange={handleFormChange} required />
                </div>
                <div className="form-group">
                  <label>End date</label>
                  <input name="endDate" type="date" value={leaveForm.endDate} onChange={handleFormChange} required />
                </div>
                <div className="form-group">
                  <label>Reason</label>
                  <textarea
                    name="reason"
                    rows="4"
                    value={leaveForm.reason}
                    onChange={handleFormChange}
                    placeholder="Leave reason"
                    style={{ width: '100%', borderRadius: '10px', border: '1px solid #d1d5db', padding: '10px' }}
                    required
                  />
                </div>
                <button type="submit">Submit leave request</button>
              </form>
              {message && <p style={{ marginTop: 14 }}>{message}</p>}
              <h4 style={{ marginTop: 24 }}>Leave history</h4>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Dates</th>
                    <th>Status</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {history.length === 0 ? (
                    <tr>
                      <td colSpan="4">No leave requests yet.</td>
                    </tr>
                  ) : (
                    history.map((item) => (
                      <tr key={item.id}>
                        <td>{item.leaveType}</td>
                        <td>{item.startDate} → {item.endDate}</td>
                        <td>
                          <span className={`status-chip ${item.status.toLowerCase()}`}>
                            {item.status}
                          </span>
                        </td>
                        <td>{item.reason}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {selected === 'leaveBalance' && (
            <div className="card">
              <h3>Leave Balance</h3>
              <p>Track your remaining leave allowances.</p>
              <ul>
                <li>Paid leave: {balance.paidLeaveBalance} days</li>
                <li>Sick leave: {balance.sickLeaveBalance} days</li>
                <li>Casual leave: {balance.casualLeaveBalance} days</li>
              </ul>
            </div>
          )}

          {selected === 'myTeamLeave' && (
            <div className="card">
              <h3>My Team Leave</h3>
              {user.role !== 'MANAGER' ? (
                <p>This view is visible to any user, but only managers see their team leave requests.</p>
              ) : (
                <>
                  <p>Requests from employees assigned to you.</p>
                  <div className="form-group">
                    <label>Filter by employee name</label>
                    <input type="text" value={teamFilter} onChange={handleTeamFilterChange} placeholder="Search employee name" />
                  </div>
                  {statusMessage && <p>{statusMessage}</p>}
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Employee</th>
                        <th>Type</th>
                        <th>Dates</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {teamLeaves.length === 0 ? (
                        <tr>
                          <td colSpan="5">No team requests found.</td>
                        </tr>
                      ) : (
                        teamLeaves.map((request) => (
                          <tr key={request.id}>
                            <td>{request.requesterName || `Employee ${request.requesterId}`}</td>
                            <td>{request.leaveType}</td>
                            <td>{request.startDate} → {request.endDate}</td>
                            <td>
                              <span className={`status-chip ${request.status.toLowerCase()}`}>
                                {request.status}
                              </span>
                            </td>
                            <td>
                              {request.status === 'PENDING' ? (
                                <>
                                  <button className="option-button" onClick={() => handleStatusUpdate(request.id, 'APPROVE')}>
                                    Approve
                                  </button>
                                  <button className="option-button" style={{ marginLeft: 8 }} onClick={() => handleStatusUpdate(request.id, 'REJECT')}>
                                    Reject
                                  </button>
                                </>
                              ) : (
                                <span>{request.status}</span>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </>
              )}
            </div>
          )}
        </section>

        <aside className="right-panel">
          <h2>Quick Actions</h2>
          <ul>
            {options.map((option) => (
              <li key={option.key}>{option.label}</li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
