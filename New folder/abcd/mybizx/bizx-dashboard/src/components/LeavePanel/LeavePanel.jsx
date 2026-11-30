// LeavePanel.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './LeavePanel.module.css';
// import api from '../../services/api'; // uncomment when backend is ready

const leaveLinks = [
  { id: 1, label: 'Apply For Leave',       path: '/leave/apply' },
  { id: 2, label: 'Leave Balance Summary', path: '/leave/balance' },
  { id: 3, label: 'My Team Leave',         path: '/leave/team' },
];

export default function LeavePanel() {
  const navigate = useNavigate();
  const [leaveData, setLeaveData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: replace with real API call
    // api.get('/leave/summary').then(res => { setLeaveData(res.data); setLoading(false); });

    // Mock data until Spring Boot is wired in:
    setTimeout(() => {
      setLeaveData({ balance: 12, pending: 2 });
      setLoading(false);
    }, 600);
  }, []);

  return (
    <aside className={styles.panel}>
      {/* Header */}
      <div className={styles.panelHeader}>
        <svg className={styles.headerIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
        </svg>
        <span className={styles.headerTitle}>Leave</span>
      </div>

      {/* Quick links */}
      <nav className={styles.linksList}>
        {leaveLinks.map(link => (
          <button
            key={link.id}
            className={styles.linkItem}
            onClick={() => navigate(link.path)}
          >
            {link.label}
            <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        ))}
      </nav>

      {/* Leave stats (from API) */}
      {!loading && leaveData && (
        <div className={styles.statsRow}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{leaveData.balance}</span>
            <span className={styles.statLabel}>Balance</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statValue}>{leaveData.pending}</span>
            <span className={styles.statLabel}>Pending</span>
          </div>
        </div>
      )}

      {loading && (
        <div className={styles.loading}>
          <span className={styles.loadingDot} />
          <span className={styles.loadingDot} style={{ animationDelay: '0.15s' }} />
          <span className={styles.loadingDot} style={{ animationDelay: '0.3s' }} />
        </div>
      )}
    </aside>
  );
}
