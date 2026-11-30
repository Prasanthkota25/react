// ModuleGrid.jsx
import { useNavigate } from 'react-router-dom';
import { modules } from '../../data/modules';
import ModuleCard from './ModuleCard';
import styles from './ModuleGrid.module.css';

export default function ModuleGrid() {
  const navigate = useNavigate();

  return (
    <main className={styles.gridWrapper}>
      <div className={styles.grid}>
        {modules.map((mod, index) => (
          <ModuleCard
            key={mod.id}
            module={mod}
            animationDelay={index * 40}
            onClick={() => navigate(mod.path)}
          />
        ))}
      </div>
    </main>
  );
}
