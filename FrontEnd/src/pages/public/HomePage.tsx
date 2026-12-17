import { useNavigate } from 'react-router-dom';
import { Button, Card } from '@/components/ui';
import styles from './HomePage.module.css';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <section className={styles.hero}>
        <span className={styles.badge}>BeautyLink Platform</span>
        <h1 className={styles.title}>
          Discover top salons &amp;{' '}
          <span className={styles.accent}>beauty masters</span>
        </h1>
        <p className={styles.subtitle}>
          Explore curated beauty services, compare salons, and book your next
          appointment with ease.
        </p>
        <div className={styles.actions}>
          <Button onClick={() => navigate('/login')}>Sign In</Button>
          <Button variant="outline" onClick={() => navigate('/register')}>
            Create Account
          </Button>
        </div>
      </section>

      <section className={styles.grid}>
        <Card title="Curated Services" subtitle="Hair, nails, skincare & more">
          <p className={styles.cardText}>
            Browse categories and find the exact treatment you are looking for.
          </p>
        </Card>
        <Card title="Verified Salons" subtitle="Locations & master teams">
          <p className={styles.cardText}>
            View salon profiles, working specialists, and convenient map
            locations.
          </p>
        </Card>
        <Card title="Seamless Booking" subtitle="Real-time status tracking">
          <p className={styles.cardText}>
            Schedule visits in a few clicks and keep track of your appointments.
          </p>
        </Card>
      </section>
    </div>
  );
}
