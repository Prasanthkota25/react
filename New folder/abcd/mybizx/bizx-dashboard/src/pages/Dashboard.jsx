// pages/Dashboard.jsx
import Navbar from '../components/Navbar/Navbar';
import Sidebar from '../components/Sidebar/Sidebar';
import ModuleGrid from '../components/ModuleGrid/ModuleGrid';
import LeavePanel from '../components/LeavePanel/LeavePanel';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  return (
    <div className={styles.shell}>
      <Navbar />
      <div className={styles.body}>
        <Sidebar />
        <ModuleGrid />
        <LeavePanel />
      </div>
      <footer className={styles.footer}>
        <span>Version 1.0.7</span>
        <span>Copyright © 2026 | All Rights Reserved | Infinite Computer Solutions</span>
        <span>Get your BizX App 🍎 ▶</span>
      </footer>
    </div>
  );
}
