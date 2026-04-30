export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('es-ES').format(value);
};

export const formatPercent = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

export const formatTierName = (aiAddon: boolean, maintenanceAddon: boolean, storageAddon = false, platformSupportAddon = false): string => {
  const parts = ['Base'];
  if (aiAddon) parts.push('AI');
  if (maintenanceAddon) parts.push('Mtto.');
  if (storageAddon) parts.push('Almac.');
  if (platformSupportAddon) parts.push('Soporte');
  return parts.join(' + ');
};

export const formatDate = (dateStr: string): string => {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateStr));
};
