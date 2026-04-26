import type { TimeSeriesPoint } from '../Types';

export interface ROIMetrics {
  incidentsAvoided: number;
  estimatedSavings: number;
  uptimeImprovement: number;
  maintenanceCostReduction: number;
  savingsHistory: TimeSeriesPoint[];
  incidents: ROIIncident[];
  uptimeDetail: UptimeDetail;
  maintenanceDetail: MaintenanceDetail;
}

export interface ROIIncident {
  id: string;
  date: string;
  type: 'telecom' | 'fishfarm';
  description: string;
  estimatedSaving: number;
}

export interface UptimeDetail {
  before: number;
  after: number;
  improvement: number;
  monthlyHistory: { month: string; uptime: number }[];
}

export interface MaintenanceDetail {
  previousCostMonthly: number;
  currentCostMonthly: number;
  reduction: number;
  breakdown: { category: string; previousCost: number; currentCost: number }[];
}

export interface ROIClientSummary {
  clientId: string;
  clientName: string;
  type: 'telecom' | 'fishfarm';
  incidentsAvoided: number;
  estimatedSavings: number;
}

export const mockROIByClient: ROIClientSummary[] = [
  { clientId: 'cli-001', clientName: 'TelcoNorte S.A.', type: 'telecom', incidentsAvoided: 5, estimatedSavings: 28400000 },
  { clientId: 'cli-002', clientName: 'AquaSur Piscifactorias', type: 'fishfarm', incidentsAvoided: 3, estimatedSavings: 19200000 },
  { clientId: 'cli-003', clientName: 'OceanFresh Premium', type: 'fishfarm', incidentsAvoided: 4, estimatedSavings: 22100000 },
  { clientId: 'cli-004', clientName: 'RedSur Telecomunicaciones', type: 'telecom', incidentsAvoided: 3, estimatedSavings: 17500000 },
  { clientId: 'cli-005', clientName: 'Conecta Mobile', type: 'telecom', incidentsAvoided: 2, estimatedSavings: 13200000 },
  { clientId: 'cli-006', clientName: 'PacificFish Ltda.', type: 'fishfarm', incidentsAvoided: 2, estimatedSavings: 11800000 },
  { clientId: 'cli-007', clientName: 'TowerLink Corp', type: 'telecom', incidentsAvoided: 1, estimatedSavings: 7800000 },
  { clientId: 'cli-008', clientName: 'MarVerde Acuicultura', type: 'fishfarm', incidentsAvoided: 2, estimatedSavings: 14700000 },
  { clientId: 'cli-010', clientName: 'BioMar Solutions', type: 'fishfarm', incidentsAvoided: 1, estimatedSavings: 7800000 },
];

export const mockROIMetrics: ROIMetrics = {
  incidentsAvoided: 23,
  estimatedSavings: 142500000,
  uptimeImprovement: 12.4,
  maintenanceCostReduction: 34.7,
  uptimeDetail: {
    before: 86.3,
    after: 98.7,
    improvement: 12.4,
    monthlyHistory: [
      { month: 'Nov 2025', uptime: 91.2 },
      { month: 'Dic 2025', uptime: 93.5 },
      { month: 'Ene 2026', uptime: 95.8 },
      { month: 'Feb 2026', uptime: 97.1 },
      { month: 'Mar 2026', uptime: 98.3 },
      { month: 'Abr 2026', uptime: 98.7 },
    ],
  },
  maintenanceDetail: {
    previousCostMonthly: 8500000,
    currentCostMonthly: 5550000,
    reduction: 34.7,
    breakdown: [
      { category: 'Reparaciones de emergencia', previousCost: 3200000, currentCost: 800000 },
      { category: 'Reemplazo de componentes', previousCost: 2100000, currentCost: 1500000 },
      { category: 'Visitas tecnicas no programadas', previousCost: 1800000, currentCost: 450000 },
      { category: 'Mantenimiento preventivo', previousCost: 1400000, currentCost: 2800000 },
    ],
  },
  savingsHistory: [
    { timestamp: '2025-11', value: 15200000 },
    { timestamp: '2025-12', value: 18700000 },
    { timestamp: '2026-01', value: 24300000 },
    { timestamp: '2026-02', value: 22100000 },
    { timestamp: '2026-03', value: 28900000 },
    { timestamp: '2026-04', value: 33300000 },
  ],
  incidents: [
    { id: 'roi-01', date: '2026-04-20', type: 'telecom', description: 'Falla de bateria detectada antes de corte total - Torre Cerro Alto', estimatedSaving: 8500000 },
    { id: 'roi-02', date: '2026-04-15', type: 'fishfarm', description: 'Caida de oxigeno prevenida en Estanque Bravo - mortalidad evitada', estimatedSaving: 12300000 },
    { id: 'roi-03', date: '2026-04-08', type: 'telecom', description: 'Sobrecalentamiento de rack detectado - downtime evitado', estimatedSaving: 6200000 },
    { id: 'roi-04', date: '2026-03-28', type: 'fishfarm', description: 'pH critico detectado en Estanque Charlie - tratamiento preventivo', estimatedSaving: 4800000 },
    { id: 'roi-05', date: '2026-03-15', type: 'telecom', description: 'Intrusion detectada en shelter - respuesta rapida activada', estimatedSaving: 3500000 },
    { id: 'roi-06', date: '2026-03-02', type: 'fishfarm', description: 'Falla de sensor de turbidez detectada - calibracion preventiva', estimatedSaving: 2100000 },
    { id: 'roi-07', date: '2026-02-20', type: 'telecom', description: 'Generador con combustible bajo - recarga programada a tiempo', estimatedSaving: 5400000 },
    { id: 'roi-08', date: '2026-02-10', type: 'telecom', description: 'Latencia alta detectada - redireccion de trafico automatica', estimatedSaving: 7800000 },
  ],
};
