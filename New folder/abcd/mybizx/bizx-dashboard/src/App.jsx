// App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';

// Placeholder page for every module (replace each with real component later)
function ComingSoon({ name }) {
  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--navy-darkest)',
      color: 'var(--text-secondary)',
      fontFamily: 'var(--font-display)',
      gap: '12px'
    }}>
      <div style={{ fontSize: '28px', color: 'var(--text-primary)' }}>{name}</div>
      <div style={{ fontSize: '14px' }}>This module is under development</div>
      <a href="/" style={{ color: 'var(--accent-blue)', fontSize: '13px' }}>← Back to Dashboard</a>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />

          {/* Protected: Dashboard */}
          <Route path="/" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />

          {/* Protected: Module pages (add real components as you build them) */}
          {[
            'asset-management', 'elm', 'brand-vault', 'core-hr',
            'covid-vaccination', 'expense', 'incident-management',
            'infinite-horizons', 'information-security', 'leave',
            'mis', 'procurement', 'project', 'recruitment', 'skill-pack',
            'rootz', 'timesheet', 'travel', 'visa', 'service-management',
            'holiday-lists', 'leave-policy', 'create-rin', 'create-rin-zyter',
            'referral-portal', 'referral-process', 'referral-policy',
            'leave/apply', 'leave/balance', 'leave/team',
          ].map(path => (
            <Route
              key={path}
              path={`/${path}`}
              element={
                <ProtectedRoute>
                  <ComingSoon name={path.replace(/-/g, ' ').replace(/\//g, ' › ').replace(/\b\w/g, c => c.toUpperCase())} />
                </ProtectedRoute>
              }
            />
          ))}

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
