import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.meta}>
          MANSUR IMAN · +254 746 529 997 · NAIROBI, KE
        </span>
        <div className={styles.links}>
          <a
            href="https://github.com/mansuur-iman"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mansur-iman-550588370/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            LinkedIn
          </a>
          <a
            href="https://x.com/mansuur_iman"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            X
          </a>
          <a href="mailto:mansuriman18@gmail.com" className={styles.link}>
            mansuriman18@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
