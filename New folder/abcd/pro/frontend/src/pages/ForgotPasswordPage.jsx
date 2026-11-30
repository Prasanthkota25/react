import { useState } from 'react';
import { Link } from 'react-router-dom';
import { forgotPassword } from '../api/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await forgotPassword(email);
    setMessage(result.message || 'If your email exists, you will receive instructions shortly.');
  };

  return (
    <div className="login-layout">
      <div className="card" style={{ maxWidth: 420, width: '100%' }}>
        <h1 className="page-title">Forgot Password</h1>
        <p>Enter your email and we will help you recover your account.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" required />
          </div>
          <button type="submit">Send reset link</button>
        </form>
        <div className="link-row" style={{ marginTop: 16 }}>
          <Link to="/login">Back to login</Link>
        </div>
        {message && <p style={{ marginTop: 14 }}>{message}</p>}
      </div>
    </div>
  );
}
