export type AlertSeverity = 'critical' | 'warning' | 'info';
export type StatusLevel = 'online' | 'offline' | 'degraded' | 'maintenance';

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  timestamp: string;
  acknowledged: boolean;
}

export interface TimeSeriesPoint {
  timestamp: string;
  value: number;
}

export interface Subscription {
  id: string;
  clientId: string;
  plan: 'basic' | 'standard' | 'premium';
  type: 'telecom' | 'fishfarm';
  startDate: string;
  endDate: string;
  monthlyPrice: number;
  status: 'active' | 'expired' | 'trial';
}
