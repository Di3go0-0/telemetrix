import { useState } from 'react';
import { jsPDF } from 'jspdf';
import { Button } from '../Button';
import styles from './ExportButton.module.css';

interface Props {
  label?: string;
  format?: 'PDF' | 'CSV';
}

const generateCSV = (): string => {
  const now = new Date().toLocaleDateString('es-ES');
  return [
    'Telemetrix - Reporte exportado',
    `Fecha de generacion,${now}`,
    '',
    'Metrica,Valor',
    'Uptime promedio,99.7%',
    'Monitoreo,24/7',
    'Reduccion costos mantenimiento,40%',
    'Alertas activas,5',
    '',
    'Este es un reporte de demostracion generado por la plataforma Telemetrix.',
  ].join('\n');
};

const generatePDF = (filename: string) => {
  const doc = new jsPDF();
  const now = new Date().toLocaleDateString('es-ES');

  doc.setFillColor(30, 41, 59);
  doc.rect(0, 0, 210, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.text('TELEMETRIX', 20, 20);
  doc.setFontSize(10);
  doc.text('Monitoreo inteligente de infraestructura', 20, 28);
  doc.text(`Generado: ${now}`, 20, 35);

  doc.setTextColor(30, 41, 59);
  doc.setFontSize(14);
  doc.text('Resumen Ejecutivo', 20, 55);

  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);

  const metrics = [
    ['Uptime promedio', '99.7%'],
    ['Monitoreo continuo', '24/7'],
    ['Reduccion costos mantenimiento', '40%'],
    ['Alertas activas', '5'],
    ['Incidentes evitados', '23'],
    ['Ahorro estimado', '$142.500.000 COP'],
  ];

  let y = 65;
  metrics.forEach(([label, value]) => {
    doc.setTextColor(100, 116, 139);
    doc.text(label, 20, y);
    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'bold');
    doc.text(value, 120, y);
    doc.setFont('helvetica', 'normal');
    y += 8;
  });

  y += 10;
  doc.setDrawColor(226, 232, 240);
  doc.line(20, y, 190, y);
  y += 10;

  doc.setTextColor(100, 116, 139);
  doc.setFontSize(8);
  doc.text('Este es un reporte de demostracion generado por la plataforma Telemetrix.', 20, y);

  doc.save(filename);
};

const downloadFile = (content: string, filename: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const ExportButton = ({ label = 'Exportar', format = 'PDF' }: Props) => {
  const [exporting, setExporting] = useState(false);
  const [done, setDone] = useState(false);

  const handleExport = () => {
    setExporting(true);
    setDone(false);
    setTimeout(() => {
      const timestamp = new Date().toISOString().slice(0, 10);
      if (format === 'CSV') {
        downloadFile(generateCSV(), `telemetrix-reporte-${timestamp}.csv`, 'text/csv;charset=utf-8');
      } else {
        generatePDF(`telemetrix-reporte-${timestamp}.pdf`);
      }
      setExporting(false);
      setDone(true);
      setTimeout(() => setDone(false), 2500);
    }, 800);
  };

  return (
    <div className={styles.wrapper}>
      <Button variant="secondary" size="sm" onClick={handleExport} disabled={exporting}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        {exporting ? 'Exportando...' : `${label} ${format}`}
      </Button>
      {done && <span className={styles.toast}>Reporte {format} descargado</span>}
    </div>
  );
};
