import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <span className={styles.brand}>BeautyLink</span> — Salon &amp;
          Beauty Booking Platform
        </div>

        <div className={styles.links}>
          <Link to="/services" className={styles.link}>
            Services
          </Link>
          <Link to="/salons" className={styles.link}>
            Salons
          </Link>
          <span>© {CURRENT_YEAR} BeautyLink</span>
        </div>
      </div>
    </footer>
  );
}
