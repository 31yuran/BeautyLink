import { Sparkles } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/salons', label: 'Salons' },
] as const;

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <Sparkles size={20} aria-hidden="true" />
          <span>BeautyLink</span>
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.navLinkActive}`
                  : styles.navLink
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.authBlock}>
          <Link to="/login" className={`${styles.authLink} ${styles.loginLink}`}>
            Sign In
          </Link>
          <Link
            to="/register"
            className={`${styles.authLink} ${styles.registerLink}`}
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}
