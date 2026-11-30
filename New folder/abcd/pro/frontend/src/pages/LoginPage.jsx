import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../api/api';

export default function LoginPage() {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (event) => {
    setCredentials({ ...credentials, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await loginUser(credentials);
    setMessage(result.message || '');
    if (result.success) {
      sessionStorage.setItem(
        'leaveAppUser',
        JSON.stringify({
          id: result.userId,
          name: result.userName,
          email: result.email,
          role: result.role,
          managerId: result.managerId,
          paidLeaveBalance: result.paidLeaveBalance,
          sickLeaveBalance: result.sickLeaveBalance,
          casualLeaveBalance: result.casualLeaveBalance
        })
      );
      navigate('/home');
    }
  };

  return (
    <div className="login-layout">
      <div className="card" style={{ maxWidth: 420, width: '100%' }}>
        <h1 className="page-title">Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" value={credentials.email} onChange={handleChange} placeholder="email@example.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input name="password" type="password" value={credentials.password} onChange={handleChange} placeholder="Password" required />
          </div>
          <button type="submit">Login</button>
        </form>
        <div className="link-row" style={{ marginTop: 16 }}>
          <Link to="/forgot-password">Forgot password?</Link>
          <Link to="/register">Register</Link>
        </div>
        {message && <p style={{ marginTop: 14 }}>{message}</p>}
      </div>
    </div>
  );
}
