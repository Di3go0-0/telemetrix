import type { Subscription, TimeSeriesPoint } from './common';

export interface Client {
  id: string;
  name: string;
  type: 'telecom' | 'fishfarm';
  subscription: Subscription;
  contactEmail: string;
  revenue: number;
  status: 'active' | 'churning' | 'inactive';
  aiAddon: boolean;
  maintenanceAddon: boolean;
  platformSupportAddon: boolean;
  storageAddon: boolean;
  infraCount: number;
  installations: number;
  withDevices: boolean;
}

export interface RevenueMetrics {
  totalMRR: number;
  totalARR: number;
  churnRate: number;
  newClientsThisMonth: number;
  revenueHistory: TimeSeriesPoint[];
  revenueByType: { type: string; amount: number }[];
  revenueByPlan: { plan: string; amount: number }[];
}
