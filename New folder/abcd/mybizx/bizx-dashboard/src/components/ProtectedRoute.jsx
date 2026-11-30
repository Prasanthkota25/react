// components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // While checking localStorage, show nothing (prevents flash)
  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--navy-darkest)',
        color: 'var(--accent-blue)',
        fontFamily: 'var(--font-display)',
        fontSize: '18px',
        letterSpacing: '2px'
      }}>
        BizX · Loading...
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}
