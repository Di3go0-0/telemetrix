import type { Client, RevenueMetrics, Technician, WorkOrder } from '../Types';
import { calculateMonthlyPrice, calculateStorageMonthly } from './pricing';

export const mockTechnicians: Technician[] = [
  { id: 'tech-001', name: 'Carlos Ramirez', zone: 'Region Norte', phone: '+57 310 555 1234', speciality: 'Telecomunicaciones' },
  { id: 'tech-002', name: 'Laura Mendoza', zone: 'Region Sur', phone: '+57 315 555 5678', speciality: 'Telecomunicaciones' },
  { id: 'tech-003', name: 'Andres Gutierrez', zone: 'Region de los Lagos', phone: '+57 320 555 9012', speciality: 'Piscifactorias' },
  { id: 'tech-004', name: 'Maria Fernanda Lopez', zone: 'Region Costa', phone: '+57 318 555 3456', speciality: 'Piscifactorias' },
];

export const mockSensorHealth = {
  totalSensors: 47,
  activeSensors: 43,
  lowBattery: 3,
  needsMaintenance: 5,
  nextMaintenanceDate: '2026-04-30',
  sensorsByClient: [
    { clientName: 'TowerLink Corp', status: 'churning', sensorsWithIssues: 4 },
    { clientName: 'SignalWave S.A.', status: 'inactive', sensorsWithIssues: 6 },
  ],
};

export const mockWorkOrders: WorkOrder[] = [
  {
    id: 'wo-001', type: 'installation', status: 'pending', priority: 'high',
    title: 'Instalacion de sensores ambientales',
    description: 'Instalar 4 sensores de temperatura, humedad y humo en nuevo shelter',
    clientName: 'TelcoNorte S.A.', siteName: 'Torre Cerro Alto', siteLocation: 'Cerro Alto, Km 12 via Norte',
    siteType: 'telecom', scheduledDate: '2026-04-28', assignedTechnicianId: 'tech-001',
  },
  {
    id: 'wo-002', type: 'maintenance', status: 'in-progress', priority: 'medium',
    title: 'Calibracion trimestral de sensores',
    description: 'Calibrar sensores de O2, pH y temperatura en todos los estanques',
    clientName: 'AquaSur Piscifactorias', siteName: 'Centro Acuicola', siteLocation: 'Region de los Lagos',
    siteType: 'fishfarm', scheduledDate: '2026-04-26', assignedTechnicianId: 'tech-003',
  },
  {
    id: 'wo-003', type: 'repair', status: 'pending', priority: 'high',
    title: 'Reemplazo sensor de bateria',
    description: 'Sensor UPS reporta lecturas erraticas - reemplazar unidad',
    clientName: 'TelcoNorte S.A.', siteName: 'Torre Cerro Alto', siteLocation: 'Cerro Alto, Km 12 via Norte',
    siteType: 'telecom', scheduledDate: '2026-04-27', assignedTechnicianId: 'tech-001',
  },
  {
    id: 'wo-004', type: 'installation', status: 'completed', priority: 'low',
    title: 'Instalacion sensor de turbidez',
    description: 'Nuevo sensor de turbidez para Estanque Echo',
    clientName: 'AquaSur Piscifactorias', siteName: 'Estanque Echo', siteLocation: 'Region de los Lagos - Estanque Echo',
    siteType: 'fishfarm', scheduledDate: '2026-04-22', assignedTechnicianId: 'tech-003',
  },
  {
    id: 'wo-005', type: 'maintenance', status: 'pending', priority: 'medium',
    title: 'Revision de sensores de seguridad',
    description: 'Verificar funcionamiento de sensores de puerta, movimiento y cable',
    clientName: 'RedSur Telecomunicaciones', siteName: 'Estacion Base Puerto Costa', siteLocation: 'Puerto Costa, Av. Marina 450',
    siteType: 'telecom', scheduledDate: '2026-04-29', assignedTechnicianId: 'tech-002',
  },
  {
    id: 'wo-006', type: 'repair', status: 'pending', priority: 'high',
    title: 'Reparar sensor de oxigeno',
    description: 'Sensor O2 en Estanque Bravo reporta valores inconsistentes',
    clientName: 'OceanFresh Premium', siteName: 'Estanque Bravo', siteLocation: 'Region de los Lagos - Estanque Bravo',
    siteType: 'fishfarm', scheduledDate: '2026-04-27', assignedTechnicianId: 'tech-004',
  },
  {
    id: 'wo-007', type: 'installation', status: 'pending', priority: 'medium',
    title: 'Instalacion de sensores estructurales',
    description: 'Instalar acelerometro y sensor de inclinacion en nueva torre',
    clientName: 'Conecta Mobile', siteName: 'Torre Norte 3', siteLocation: 'Km 8 Autopista Norte',
    siteType: 'telecom', scheduledDate: '2026-04-30', assignedTechnicianId: 'tech-001',
  },
  {
    id: 'wo-008', type: 'maintenance', status: 'in-progress', priority: 'low',
    title: 'Actualizacion firmware sensores',
    description: 'Actualizar firmware de sensores de energia a v2.4.1',
    clientName: 'RedSur Telecomunicaciones', siteName: 'Estacion Base Puerto Costa', siteLocation: 'Puerto Costa, Av. Marina 450',
    siteType: 'telecom', scheduledDate: '2026-04-26', assignedTechnicianId: 'tech-002',
  },
];

export const mockClients: Client[] = [
  {
    id: 'cli-001',
    name: 'TelcoNorte S.A.',
    type: 'telecom',
    subscription: {
      id: 'sub-001',
      clientId: 'cli-001',
      type: 'telecom',
      startDate: '2025-06-01',
      endDate: '2026-06-01',
      monthlyPrice: 0, // recalculado abajo
      status: 'active',
    },
    contactEmail: 'ops@telconorte.com',
    revenue: 0, // recalculado abajo
    status: 'active',
    aiAddon: false, maintenanceAddon: true, platformSupportAddon: true, storageAddon: true, infraCount: 4, installations: 2, withDevices: true,
  },
  {
    id: 'cli-002',
    name: 'AquaSur Piscifactorias',
    type: 'fishfarm',
    subscription: {
      id: 'sub-002',
      clientId: 'cli-002',
      type: 'fishfarm',
      startDate: '2025-09-15',
      endDate: '2026-09-15',
      monthlyPrice: 0, // recalculado abajo
      status: 'active',
    },
    contactEmail: 'admin@aquasur.co',
    revenue: 0, // recalculado abajo
    status: 'active',
    aiAddon: false, maintenanceAddon: false, platformSupportAddon: false, storageAddon: false, infraCount: 5, installations: 1, withDevices: false,
  },
  {
    id: 'cli-003',
    name: 'OceanFresh Premium',
    type: 'fishfarm',
    subscription: {
      id: 'sub-003',
      clientId: 'cli-003',
      type: 'fishfarm',
      startDate: '2025-03-01',
      endDate: '2026-03-01',
      monthlyPrice: 0, // recalculado abajo
      status: 'active',
    },
    contactEmail: 'tech@oceanfresh.com',
    revenue: 0, // recalculado abajo
    status: 'active',
    aiAddon: true, maintenanceAddon: true, platformSupportAddon: true, storageAddon: true, infraCount: 3, installations: 1, withDevices: true,
  },
  {
    id: 'cli-004',
    name: 'RedSur Telecomunicaciones',
    type: 'telecom',
    subscription: {
      id: 'sub-004',
      clientId: 'cli-004',
      type: 'telecom',
      startDate: '2025-01-10',
      endDate: '2026-01-10',
      monthlyPrice: 0, // recalculado abajo
      status: 'active',
    },
    contactEmail: 'infra@redsur.net',
    revenue: 0, // recalculado abajo
    status: 'active',
    aiAddon: true, maintenanceAddon: true, platformSupportAddon: true, storageAddon: true, infraCount: 2, installations: 3, withDevices: true,
  },
  {
    id: 'cli-005',
    name: 'Conecta Mobile',
    type: 'telecom',
    subscription: {
      id: 'sub-005',
      clientId: 'cli-005',
      type: 'telecom',
      startDate: '2025-11-01',
      endDate: '2026-11-01',
      monthlyPrice: 0, // recalculado abajo
      status: 'active',
    },
    contactEmail: 'soporte@conectamobile.com',
    revenue: 0, // recalculado abajo
    status: 'active',
    aiAddon: false, maintenanceAddon: true, platformSupportAddon: false, storageAddon: false, infraCount: 3, installations: 1, withDevices: true,
  },
  {
    id: 'cli-006',
    name: 'PacificFish Ltda.',
    type: 'fishfarm',
    subscription: {
      id: 'sub-006',
      clientId: 'cli-006',
      type: 'fishfarm',
      startDate: '2025-07-20',
      endDate: '2026-07-20',
      monthlyPrice: 0, // recalculado abajo
      status: 'active',
    },
    contactEmail: 'operaciones@pacificfish.co',
    revenue: 0, // recalculado abajo
    status: 'active',
    aiAddon: false, maintenanceAddon: false, platformSupportAddon: false, storageAddon: true, infraCount: 4, installations: 1, withDevices: false,
  },
  {
    id: 'cli-007',
    name: 'TowerLink Corp',
    type: 'telecom',
    subscription: {
      id: 'sub-007',
      clientId: 'cli-007',
      type: 'telecom',
      startDate: '2025-04-15',
      endDate: '2026-04-15',
      monthlyPrice: 0, // recalculado abajo
      status: 'active',
    },
    contactEmail: 'noc@towerlink.com',
    revenue: 0, // recalculado abajo
    status: 'churning',
    aiAddon: false, maintenanceAddon: false, platformSupportAddon: false, storageAddon: false, infraCount: 2, installations: 1, withDevices: true,
  },
  {
    id: 'cli-008',
    name: 'MarVerde Acuicultura',
    type: 'fishfarm',
    subscription: {
      id: 'sub-008',
      clientId: 'cli-008',
      type: 'fishfarm',
      startDate: '2025-08-01',
      endDate: '2026-08-01',
      monthlyPrice: 0, // recalculado abajo
      status: 'active',
    },
    contactEmail: 'cto@marverde.com',
    revenue: 0, // recalculado abajo
    status: 'active',
    aiAddon: true, maintenanceAddon: true, platformSupportAddon: true, storageAddon: true, infraCount: 4, installations: 2, withDevices: true,
  },
  {
    id: 'cli-009',
    name: 'SignalWave S.A.',
    type: 'telecom',
    subscription: {
      id: 'sub-009',
      clientId: 'cli-009',
      type: 'telecom',
      startDate: '2025-02-01',
      endDate: '2026-02-01',
      monthlyPrice: 0, // recalculado abajo
      status: 'expired',
    },
    contactEmail: 'admin@signalwave.net',
    revenue: 0, // recalculado abajo
    status: 'inactive',
    aiAddon: false, maintenanceAddon: false, platformSupportAddon: false, storageAddon: false, infraCount: 3, installations: 1, withDevices: true,
  },
  {
    id: 'cli-010',
    name: 'BioMar Solutions',
    type: 'fishfarm',
    subscription: {
      id: 'sub-010',
      clientId: 'cli-010',
      type: 'fishfarm',
      startDate: '2026-01-10',
      endDate: '2027-01-10',
      monthlyPrice: 0, // recalculado abajo
      status: 'trial',
    },
    contactEmail: 'info@biomarsolutions.com',
    revenue: 0, // recalculado abajo
    status: 'active',
    aiAddon: true, maintenanceAddon: false, platformSupportAddon: false, storageAddon: true, infraCount: 2, installations: 1, withDevices: false,
  },
];

// Helper para calcular el total mensual de un cliente (plataforma + addons + almacenamiento)
const clientMonthly = (c: Client) => {
  let total = calculateMonthlyPrice(c.aiAddon, c.maintenanceAddon, c.platformSupportAddon);
  if (c.storageAddon) total += calculateStorageMonthly(c.infraCount);
  return total;
};

// Recalcular precios de cada cliente segun pricing.json
mockClients.forEach((c) => {
  c.subscription.monthlyPrice = clientMonthly(c);
  c.revenue = c.subscription.monthlyPrice * 12;
});

// Revenue calculado dinamicamente desde clientes y pricing
const activeForRevenue = mockClients.filter((c) => c.status !== 'inactive');
const computedMRR = activeForRevenue.reduce((s, c) => s + clientMonthly(c), 0);
const telecomMRR = activeForRevenue.filter((c) => c.type === 'telecom').reduce((s, c) => s + clientMonthly(c), 0);
const fishfarmMRR = activeForRevenue.filter((c) => c.type === 'fishfarm').reduce((s, c) => s + clientMonthly(c), 0);
const baseMRR = activeForRevenue.filter((c) => !c.aiAddon && !c.maintenanceAddon && !c.platformSupportAddon && !c.storageAddon).reduce((s, c) => s + clientMonthly(c), 0);
const addonMRR = activeForRevenue.filter((c) => c.aiAddon || c.maintenanceAddon || c.platformSupportAddon || c.storageAddon).reduce((s, c) => s + clientMonthly(c), 0);

// Historial con tendencia creciente pero con altibajos realistas
const revenueVariations = [0.30, 0.38, 0.45, 0.52, 0.48, 0.55, 0.63, 0.58, 0.72, 0.68, 0.85, 1.0];
const revenueHistory = revenueVariations.map((factor, i) => {
  const d = new Date('2025-05-01');
  d.setMonth(d.getMonth() + i);
  return { timestamp: d.toISOString().slice(0, 7), value: Math.round(computedMRR * factor) };
});

export const mockRevenueMetrics: RevenueMetrics = {
  totalMRR: computedMRR,
  totalARR: computedMRR * 12,
  churnRate: 3.3,
  newClientsThisMonth: 1,
  revenueHistory,
  revenueByType: [
    { type: 'Telecomunicaciones', amount: telecomMRR },
    { type: 'Piscifactorias', amount: fishfarmMRR },
  ],
  revenueByPlan: [
    { plan: 'Solo Base', amount: baseMRR },
    { plan: 'Base + Add-ons', amount: addonMRR },
  ],
};
