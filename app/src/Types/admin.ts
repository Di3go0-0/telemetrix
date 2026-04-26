import type { Subscription, TimeSeriesPoint } from './common';

export interface Client {
  id: string;
  name: string;
  type: 'telecom' | 'fishfarm';
  plan: 'normal' | 'premium';
  subscription: Subscription;
  contactEmail: string;
  revenue: number;
  status: 'active' | 'churning' | 'inactive';
  tier: 'basic' | 'plus';
  aiAddon: boolean;
  sites: number;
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
