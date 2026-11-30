// ModuleCard.jsx
import ModuleIcon from './ModuleIcon';
import styles from './ModuleGrid.module.css';

export default function ModuleCard({ module, onClick, animationDelay }) {
  return (
    <button
      className={`${styles.card} ${module.active ? styles.cardActive : ''}`}
      onClick={onClick}
      style={{ animationDelay: `${animationDelay}ms` }}
      title={module.label}
    >
      <div className={styles.cardIcon}>
        <ModuleIcon type={module.iconType} size={38} />
      </div>
      <span className={styles.cardLabel}>{module.label}</span>
    </button>
  );
}
