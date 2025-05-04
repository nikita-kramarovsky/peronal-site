import styles from './styles.module.css';

export default function MouseScrollAnimation() {
  return (
    <div className={styles.mouseScroll}>
      <div className={styles.mouse}>
        <div className={styles.scrollWheel}/>
      </div>
    </div>
  );
}