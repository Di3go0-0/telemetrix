import type { Alert, StatusLevel, TimeSeriesPoint } from './common';

export interface WaterQuality {
  temperature: number;
  oxygen: number;
  ph: number;
  turbidity: number;
  ammonia: number;
  salinity: number;
}

export interface Pond {
  id: string;
  name: string;
  species: string;
  capacity: number;
  currentStock: number;
  status: StatusLevel;
  waterQuality: WaterQuality;
  alerts: Alert[];
  temperatureHistory: TimeSeriesPoint[];
  oxygenHistory: TimeSeriesPoint[];
  phHistory: TimeSeriesPoint[];
}

export interface FishFarm {
  id: string;
  name: string;
  location: string;
  ponds: Pond[];
  overallStatus: StatusLevel;
}
