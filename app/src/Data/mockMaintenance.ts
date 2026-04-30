export interface MaintenanceRecord {
  id: string;
  date: string;
  clientId: string;
  clientName: string;
  siteType: 'telecom' | 'fishfarm';
  siteName: string;
  type: 'preventive' | 'corrective' | 'upgrade';
  description: string;
  partsReplaced: { name: string; cost: number }[];
  laborCost: number; // $0 - mano de obra incluida en suscripcion del add-on
  totalCost: number; // solo equipos reemplazados
  technicianName: string;
  status: 'completed' | 'invoiced' | 'paid';
}

export const mockMaintenanceRecords: MaintenanceRecord[] = [
  {
    id: 'mnt-001', date: '2026-04-20', clientId: 'cli-001', clientName: 'TelcoNorte S.A.',
    siteType: 'telecom', siteName: 'Torre Cerro Alto', type: 'corrective',
    description: 'Reemplazo de UPS principal por falla de celdas',
    partsReplaced: [{ name: 'UPS 3kVA Rack', cost: 2850000 }, { name: 'Baterias 12V x4', cost: 680000 }],
    laborCost: 0, totalCost: 3530000, technicianName: 'Carlos Ramirez', status: 'invoiced',
  },
  {
    id: 'mnt-002', date: '2026-04-15', clientId: 'cli-001', clientName: 'TelcoNorte S.A.',
    siteType: 'telecom', siteName: 'Torre Cerro Alto', type: 'preventive',
    description: 'Revision trimestral de sistema electrico y limpieza de filtros',
    partsReplaced: [{ name: 'Filtros aire shelter x2', cost: 120000 }],
    laborCost: 0, totalCost: 120000, technicianName: 'Carlos Ramirez', status: 'paid',
  },
  {
    id: 'mnt-003', date: '2026-04-10', clientId: 'cli-003', clientName: 'OceanFresh Premium',
    siteType: 'fishfarm', siteName: 'Estanque Bravo', type: 'corrective',
    description: 'Reparacion de bomba de oxigenacion y reemplazo de difusores',
    partsReplaced: [{ name: 'Bomba O2 1HP', cost: 1450000 }, { name: 'Difusores ceramicos x6', cost: 360000 }],
    laborCost: 0, totalCost: 1810000, technicianName: 'Andres Gutierrez', status: 'invoiced',
  },
  {
    id: 'mnt-004', date: '2026-03-28', clientId: 'cli-004', clientName: 'RedSur Telecomunicaciones',
    siteType: 'telecom', siteName: 'Estacion Base Puerto Costa', type: 'upgrade',
    description: 'Upgrade de sistema de refrigeracion del shelter',
    partsReplaced: [{ name: 'Aire acondicionado precision 5kW', cost: 4200000 }, { name: 'Termostato digital', cost: 280000 }],
    laborCost: 0, totalCost: 4480000, technicianName: 'Laura Mendoza', status: 'paid',
  },
  {
    id: 'mnt-005', date: '2026-03-20', clientId: 'cli-005', clientName: 'Conecta Mobile',
    siteType: 'telecom', siteName: 'Torre Norte 2', type: 'preventive',
    description: 'Inspeccion estructural y ajuste de tensores',
    partsReplaced: [{ name: 'Cable tensor galvanizado 50m', cost: 320000 }],
    laborCost: 0, totalCost: 320000, technicianName: 'Carlos Ramirez', status: 'paid',
  },
  {
    id: 'mnt-006', date: '2026-03-15', clientId: 'cli-003', clientName: 'OceanFresh Premium',
    siteType: 'fishfarm', siteName: 'Estanque Charlie', type: 'preventive',
    description: 'Limpieza de filtros y revision de sistema de recirculacion',
    partsReplaced: [{ name: 'Malla filtrante 100 micras', cost: 180000 }, { name: 'Empaque bomba recirculacion', cost: 45000 }],
    laborCost: 0, totalCost: 225000, technicianName: 'Maria Fernanda Lopez', status: 'paid',
  },
  {
    id: 'mnt-007', date: '2026-03-05', clientId: 'cli-008', clientName: 'MarVerde Acuicultura',
    siteType: 'fishfarm', siteName: 'Estanque Alpha', type: 'corrective',
    description: 'Reparacion de compuerta de drenaje y sello hidraulico',
    partsReplaced: [{ name: 'Compuerta inox 8"', cost: 890000 }, { name: 'Sello hidraulico', cost: 125000 }],
    laborCost: 0, totalCost: 1015000, technicianName: 'Andres Gutierrez', status: 'invoiced',
  },
  {
    id: 'mnt-008', date: '2026-02-20', clientId: 'cli-004', clientName: 'RedSur Telecomunicaciones',
    siteType: 'telecom', siteName: 'Estacion Base Puerto Costa', type: 'preventive',
    description: 'Mantenimiento de generador diesel y cambio de aceite',
    partsReplaced: [{ name: 'Aceite motor 15W-40 x8L', cost: 240000 }, { name: 'Filtro aceite', cost: 85000 }, { name: 'Filtro combustible', cost: 95000 }],
    laborCost: 0, totalCost: 420000, technicianName: 'Laura Mendoza', status: 'paid',
  },
];
