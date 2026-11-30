import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/api';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await registerUser(form);
    setMessage(result.message || 'Registration complete.');
    if (result.success) {
      setTimeout(() => navigate('/login'), 900);
    }
  };

  return (
    <div className="login-layout">
      <div className="card" style={{ maxWidth: 460, width: '100%' }}>
        <h1 className="page-title">Create an account</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@example.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Create a password" required />
          </div>
          <button type="submit">Register</button>
        </form>
        <div className="link-row" style={{ marginTop: 16 }}>
          <span>Already have an account?</span>
          <Link to="/login">Login</Link>
        </div>
        {message && <p style={{ marginTop: 14 }}>{message}</p>}
      </div>
    </div>
  );
}
