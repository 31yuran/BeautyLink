import styles from './Spinner.module.css';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps {
  size?: SpinnerSize;
  label?: string;
  centered?: boolean;
  className?: string;
}

export function Spinner({
  size = 'md',
  label,
  centered = false,
  className,
}: SpinnerProps) {
  const wrapperClasses = [
    styles.wrapper,
    centered ? styles.centered : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={wrapperClasses} role="status" aria-live="polite">
      <span
        className={`${styles.spinner} ${styles[size]}`}
        aria-hidden="true"
      />
      {label && <span className={styles.label}>{label}</span>}
    </span>
  );
}
