import { useState } from 'react';
import { Button } from '../Button';
import styles from './ExportButton.module.css';

interface Props {
  label?: string;
  format?: 'PDF' | 'CSV';
}

export const ExportButton = ({ label = 'Exportar', format = 'PDF' }: Props) => {
  const [exporting, setExporting] = useState(false);
  const [done, setDone] = useState(false);

  const handleExport = () => {
    setExporting(true);
    setDone(false);
    setTimeout(() => {
      setExporting(false);
      setDone(true);
      setTimeout(() => setDone(false), 2500);
    }, 1500);
  };

  return (
    <div className={styles.wrapper}>
      <Button variant="secondary" size="sm" onClick={handleExport} disabled={exporting}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        {exporting ? 'Exportando...' : `${label} ${format}`}
      </Button>
      {done && <span className={styles.toast}>Reporte {format} generado</span>}
    </div>
  );
};
