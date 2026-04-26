import styles from './Skeleton.module.css';

interface Props {
  variant?: 'text' | 'card' | 'chart' | 'circle';
  width?: string;
  height?: string;
  count?: number;
}

export const Skeleton = ({ variant = 'text', width, height, count = 1 }: Props) => {
  const items = Array.from({ length: count }, (_, i) => i);

  return (
    <>
      {items.map((i) => (
        <div
          key={i}
          className={`${styles.skeleton} ${styles[variant]}`}
          style={{ width, height }}
        />
      ))}
    </>
  );
};
