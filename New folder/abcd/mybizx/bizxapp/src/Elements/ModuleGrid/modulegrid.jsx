// components/ModuleGrid/ModuleGrid.jsx
import { useNavigate } from 'react-router-dom';
import { modules } from '../../data/modules'; // your config array
import ModuleCard from './ModuleCard';
import styles from './ModuleGrid.module.css';

export default function ModuleGrid() {
  const navigate = useNavigate();
  return (
    <div className={styles.grid}>
      {modules.map(mod => (
        <ModuleCard
          key={mod.id}
          module={mod}
          onClick={() => navigate(mod.path)}
        />
      ))}
    </div>
  );
}