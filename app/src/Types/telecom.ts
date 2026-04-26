import type { Alert, StatusLevel, TimeSeriesPoint } from './common';

// ===== Frente 1: Ambiente =====
export interface EnvironmentSensors {
  temperature: number;
  humidity: number;
  smokeDetected: boolean;
  floodDetected: boolean;
  temperatureHistory: TimeSeriesPoint[];
  humidityHistory: TimeSeriesPoint[];
}

// ===== Frente 2: Energia =====
export interface EnergySensors {
  voltage: number;
  current: number;
  consumption: number;
  batteryLevel: number;
  batteryHealth: number;
  fuelLevel?: number;
  powerFailure: boolean;
  voltageHistory: TimeSeriesPoint[];
  consumptionHistory: TimeSeriesPoint[];
  batteryHistory: TimeSeriesPoint[];
}

// ===== Frente 3: Estructura =====
export interface StructureSensors {
  vibration: number;
  tilt: number;
  strain: number;
  vibrationHistory: TimeSeriesPoint[];
  tiltHistory: TimeSeriesPoint[];
}

// ===== Frente 4: Seguridad =====
export interface SecuritySensors {
  doorOpen: boolean;
  motionDetected: boolean;
  cableIntrusionDetected: boolean;
  lastAccessTime: string;
  lastAccessBy: string;
  accessLog: { timestamp: string; person: string; action: string }[];
}

// ===== Frente 5: Estado de Equipos (lo que ya existia + extras) =====
export interface Antenna {
  id: string;
  name: string;
  status: StatusLevel;
  signalStrength: number;
  bandwidth: number;
  uptime: number;
  signalHistory: TimeSeriesPoint[];
  bandwidthHistory: TimeSeriesPoint[];
}

export interface EquipmentStatus {
  antennas: Antenna[];
  routerStatus: StatusLevel;
  routerCpu: number;
  routerMemory: number;
  routerTemperature: number;
  linkLatency: number;
  linkPacketLoss: number;
  cpuHistory: TimeSeriesPoint[];
  latencyHistory: TimeSeriesPoint[];
}

// ===== Torre / Sitio (modelo principal) =====
export interface TelecomTower {
  id: string;
  name: string;
  location: string;
  region: string;
  type: 'torre' | 'estacion-base' | 'shelter';
  overallStatus: StatusLevel;
  environment: EnvironmentSensors;
  energy: EnergySensors;
  structure: StructureSensors;
  security: SecuritySensors;
  equipment: EquipmentStatus;
  alerts: Alert[];
  lastMaintenance: string;
  nextMaintenance: string;
}

export interface MaintenanceEvent {
  id: string;
  towerId: string;
  towerName: string;
  type: 'preventive' | 'corrective' | 'emergency';
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  scheduledDate: string;
  completedDate?: string;
  description: string;
  technician: string;
  category: 'ambiente' | 'energia' | 'estructura' | 'seguridad' | 'equipos' | 'general';
}
