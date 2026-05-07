import { personal } from "../data/portfolio";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.logo}>
          <span className={styles.bracket}>[</span>AR<span className={styles.bracket}>]</span>
        </span>
        <p className={styles.copy}>
          © {new Date().getFullYear()} {personal.name} · Designed & built by me
        </p>
        <p className={styles.stack}>
          React · Vite · Framer Motion
        </p>
      </div>
    </footer>
  );
}
