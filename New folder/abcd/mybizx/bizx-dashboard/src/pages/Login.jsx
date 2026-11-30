// pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// import { authAPI } from '../services/api'; // uncomment for real API
import styles from './Login.module.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      // ── Real Spring Boot call (uncomment when ready) ──────────────
      // const { data } = await authAPI.login(form);
      // login(data.user, data.token);

      // ── Mock login for now ─────────────────────────────────────────
      await new Promise(r => setTimeout(r, 800));
      login(
        {
          name: 'Kota Janaki Naga Prasanth',
          id: '1029189',
          hrPartnerName: 'Shiva Sharma (1029189)',
          role: 'HR Partner',
        },
        'mock-jwt-token'
      );
      navigate('/', { replace: true });
    } catch (err) {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logo}>
          <span className={styles.logoText}>Biz</span>
          <span className={styles.logoAccent}>X</span>
          <span className={styles.logoCurl}>∿</span>
        </div>
        <p className={styles.subtitle}>Employee Self Service Portal</p>

        {/* Form */}
        <div className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Username</label>
            <input
              className={styles.input}
              type="text"
              placeholder="Enter your username"
              value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
              autoFocus
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Password</label>
            <input
              className={styles.input}
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
            />
          </div>
          {error && <div className={styles.error}>{error}</div>}
          <button
            className={styles.btn}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </div>
      </div>
      <div className={styles.footerText}>
        © 2026 Infinite Computer Solutions
      </div>
    </div>
  );
}
