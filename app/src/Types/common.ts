export type AlertSeverity = 'critical' | 'warning' | 'info';
export type StatusLevel = 'online' | 'offline' | 'degraded' | 'maintenance';

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  timestamp: string;
  acknowledged: boolean;
  deviceName?: string;
  deviceLocation?: string;
  assignedTechnician?: string;
}

export interface Technician {
  id: string;
  name: string;
  zone: string;
  phone: string;
  speciality: string;
}

export interface TimeSeriesPoint {
  timestamp: string;
  value: number;
}

export interface Subscription {
  id: string;
  clientId: string;
  type: 'telecom' | 'fishfarm';
  startDate: string;
  endDate: string;
  monthlyPrice: number;
  status: 'active' | 'expired' | 'trial';
}

export interface WorkOrder {
  id: string;
  type: 'installation' | 'maintenance' | 'repair';
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  clientName: string;
  siteName: string;
  siteLocation: string;
  siteType: 'telecom' | 'fishfarm';
  scheduledDate: string;
  assignedTechnicianId: string;
}
