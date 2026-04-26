import type { Alert, StatusLevel, TimeSeriesPoint } from './common';

export interface Antenna {
  id: string;
  name: string;
  location: string;
  status: StatusLevel;
  signalStrength: number;
  bandwidth: number;
  uptime: number;
  lastMaintenance: string;
  nextMaintenance: string;
  alerts: Alert[];
  signalHistory: TimeSeriesPoint[];
  bandwidthHistory: TimeSeriesPoint[];
}

export interface TelecomSite {
  id: string;
  name: string;
  region: string;
  antennas: Antenna[];
  overallStatus: StatusLevel;
}

export interface MaintenanceEvent {
  id: string;
  antennaId: string;
  antennaName: string;
  siteName: string;
  type: 'preventive' | 'corrective' | 'emergency';
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  scheduledDate: string;
  completedDate?: string;
  description: string;
  technician: string;
}
