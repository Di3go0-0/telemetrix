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

export const formatPlanName = (plan: string): string => {
  const labels: Record<string, string> = { normal: 'Normal', premium: 'AI', basic: 'Basico', plus: 'Plus' };
  return labels[plan] ?? plan;
};

export const formatTierName = (tier: string, aiAddon: boolean): string => {
  const base = tier === 'plus' ? 'Plus' : 'Basico';
  return aiAddon ? `${base} + AI` : base;
};

export const formatDate = (dateStr: string): string => {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateStr));
};
