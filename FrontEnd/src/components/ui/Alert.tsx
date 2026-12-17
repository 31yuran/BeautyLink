import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
} from 'lucide-react';
import type { ReactNode } from 'react';
import styles from './Alert.module.css';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

const ICONS = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: AlertCircle,
} as const;

export function Alert({
  variant = 'info',
  title,
  children,
  className,
}: AlertProps) {
  const Icon = ICONS[variant];
  const classes = [styles.alert, styles[variant], className ?? '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} role="alert">
      <Icon className={styles.icon} size={18} aria-hidden="true" />
      <div className={styles.content}>
        {title && <div className={styles.title}>{title}</div>}
        <div>{children}</div>
      </div>
    </div>
  );
}
