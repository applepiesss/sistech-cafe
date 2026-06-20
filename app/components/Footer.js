import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.icons}>
        <span>📸</span>
        <span>🐦</span>
        <span>💬</span>
      </div>
      <p className={styles.text}>Made with Love by Nadia Aisyah Fazila</p>
    </footer>
  );
}