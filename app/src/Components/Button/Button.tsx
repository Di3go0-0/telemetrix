import { type ReactNode, type ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...rest
}: Props) => {
  const classes = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`.trim();

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
};
