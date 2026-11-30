// Sidebar.jsx
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { popularLinks } from '../../data/modules';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className={styles.sidebar}>
      {/* HR Partner section */}
      <div className={styles.partnerSection}>
        <div className={styles.sectionTitle}>HR Partner</div>
        <div className={styles.partnerInfo}>
          <div className={styles.partnerLabel}>HR Partner Name :</div>
          <div className={styles.partnerName}>
            {user?.hrPartnerName || 'Shiva Sharma (1029189)'}
          </div>
        </div>
      </div>

      {/* Popular Links section */}
      <div className={styles.linksSection}>
        <div className={styles.sectionTitle}>Popular Links</div>
        <nav className={styles.linksList}>
          {popularLinks.map(link => (
            <button
              key={link.id}
              className={`${styles.linkItem} ${location.pathname === link.path ? styles.active : ''}`}
              onClick={() => navigate(link.path)}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
