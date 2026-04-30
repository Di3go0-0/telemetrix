export interface Invoice {
  id: string;
  clientId: string;
  clientName: string;
  month: string; // YYYY-MM
  type: 'platform' | 'maintenance' | 'installation';
  items: InvoiceItem[];
  subtotal: number;
  status: 'paid' | 'pending' | 'overdue' | 'open'; // open = mes actual en curso
  paidDate?: string;
  dueDate: string;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

// Facturas con precios del nuevo modelo:
// Plataforma Base: $8.000.000/mes (fijo)
// Add-on AI: $2.000.000/mes
// Add-on Mantenimiento: $2.000.000/mes (mano de obra incluida, equipos aparte)
// Add-on Soporte Plataforma: $2.000.000/mes
// Add-on Almacenamiento: $2.000.000/infraestructura/mes
// Instalación: $20M sin dispositivos, $30M con dispositivos (12 cuotas)

export const mockInvoices: Invoice[] = [
  // ===== TelcoNorte S.A. (cli-001) =====
  // Base + Mantenimiento + Soporte + Almacenamiento(4 infra) = 8M + 2M + 2M + 8M = 20M/mes
  // Instalación: 2 inst con dispositivos, 5% dto = (30M x 2) x 0.95 / 12 = 4.750.000/mes
  {
    id: 'inv-001', clientId: 'cli-001', clientName: 'TelcoNorte S.A.', month: '2026-04', type: 'platform',
    items: [
      { description: 'Plataforma de monitoreo (precio fijo)', quantity: 1, unitPrice: 8000000, total: 8000000 },
      { description: 'Add-on Mantenimiento de Instalaciones', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Add-on Soporte y Servicio de Plataforma', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Almacenamiento de datos historicos (4 infra)', quantity: 4, unitPrice: 2000000, total: 8000000 },
    ],
    subtotal: 20000000, status: 'pending', dueDate: '2026-05-05',
  },
  {
    id: 'inv-002', clientId: 'cli-001', clientName: 'TelcoNorte S.A.', month: '2026-04', type: 'maintenance',
    items: [
      { description: 'Reemplazo UPS 3kVA Rack', quantity: 1, unitPrice: 2850000, total: 2850000 },
      { description: 'Baterias 12V x4', quantity: 4, unitPrice: 170000, total: 680000 },
    ],
    subtotal: 3530000, status: 'pending', dueDate: '2026-05-05',
  },
  {
    id: 'inv-003', clientId: 'cli-001', clientName: 'TelcoNorte S.A.', month: '2026-03', type: 'platform',
    items: [
      { description: 'Plataforma de monitoreo (precio fijo)', quantity: 1, unitPrice: 8000000, total: 8000000 },
      { description: 'Add-on Mantenimiento de Instalaciones', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Add-on Soporte y Servicio de Plataforma', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Almacenamiento de datos historicos (4 infra)', quantity: 4, unitPrice: 2000000, total: 8000000 },
    ],
    subtotal: 20000000, status: 'paid', paidDate: '2026-04-03', dueDate: '2026-04-05',
  },
  {
    id: 'inv-004', clientId: 'cli-001', clientName: 'TelcoNorte S.A.', month: '2026-03', type: 'maintenance',
    items: [
      { description: 'Filtros aire shelter x2', quantity: 2, unitPrice: 60000, total: 120000 },
    ],
    subtotal: 120000, status: 'paid', paidDate: '2026-04-03', dueDate: '2026-04-05',
  },
  {
    id: 'inv-005', clientId: 'cli-001', clientName: 'TelcoNorte S.A.', month: '2026-02', type: 'platform',
    items: [
      { description: 'Plataforma de monitoreo (precio fijo)', quantity: 1, unitPrice: 8000000, total: 8000000 },
      { description: 'Add-on Mantenimiento de Instalaciones', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Add-on Soporte y Servicio de Plataforma', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Almacenamiento de datos historicos (4 infra)', quantity: 4, unitPrice: 2000000, total: 8000000 },
    ],
    subtotal: 20000000, status: 'paid', paidDate: '2026-03-02', dueDate: '2026-03-05',
  },

  // ===== OceanFresh Premium (cli-003) =====
  // Base + AI + Mantenimiento + Soporte + Almacenamiento(3 infra) = 8M + 2M + 2M + 2M + 6M = 20M/mes
  {
    id: 'inv-010', clientId: 'cli-003', clientName: 'OceanFresh Premium', month: '2026-04', type: 'platform',
    items: [
      { description: 'Plataforma de monitoreo (precio fijo)', quantity: 1, unitPrice: 8000000, total: 8000000 },
      { description: 'Add-on AI', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Add-on Mantenimiento de Instalaciones', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Add-on Soporte y Servicio de Plataforma', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Almacenamiento de datos historicos (3 infra)', quantity: 3, unitPrice: 2000000, total: 6000000 },
    ],
    subtotal: 20000000, status: 'pending', dueDate: '2026-05-05',
  },
  {
    id: 'inv-011', clientId: 'cli-003', clientName: 'OceanFresh Premium', month: '2026-04', type: 'maintenance',
    items: [
      { description: 'Bomba O2 1HP', quantity: 1, unitPrice: 1450000, total: 1450000 },
      { description: 'Difusores ceramicos x6', quantity: 6, unitPrice: 60000, total: 360000 },
    ],
    subtotal: 1810000, status: 'open', dueDate: '2026-05-05',
  },
  {
    id: 'inv-012', clientId: 'cli-003', clientName: 'OceanFresh Premium', month: '2026-03', type: 'platform',
    items: [
      { description: 'Plataforma de monitoreo (precio fijo)', quantity: 1, unitPrice: 8000000, total: 8000000 },
      { description: 'Add-on AI', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Add-on Mantenimiento de Instalaciones', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Add-on Soporte y Servicio de Plataforma', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Almacenamiento de datos historicos (3 infra)', quantity: 3, unitPrice: 2000000, total: 6000000 },
    ],
    subtotal: 20000000, status: 'paid', paidDate: '2026-04-02', dueDate: '2026-04-05',
  },
  {
    id: 'inv-013', clientId: 'cli-003', clientName: 'OceanFresh Premium', month: '2026-03', type: 'maintenance',
    items: [
      { description: 'Malla filtrante 100 micras', quantity: 1, unitPrice: 180000, total: 180000 },
      { description: 'Empaque bomba recirculacion', quantity: 1, unitPrice: 45000, total: 45000 },
    ],
    subtotal: 225000, status: 'paid', paidDate: '2026-04-02', dueDate: '2026-04-05',
  },

  // ===== RedSur Telecomunicaciones (cli-004) =====
  // Base + AI + Mantenimiento + Soporte + Almacenamiento(2 infra) = 8M + 2M + 2M + 2M + 4M = 18M/mes
  {
    id: 'inv-020', clientId: 'cli-004', clientName: 'RedSur Telecomunicaciones', month: '2026-04', type: 'platform',
    items: [
      { description: 'Plataforma de monitoreo (precio fijo)', quantity: 1, unitPrice: 8000000, total: 8000000 },
      { description: 'Add-on AI', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Add-on Mantenimiento de Instalaciones', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Add-on Soporte y Servicio de Plataforma', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Almacenamiento de datos historicos (2 infra)', quantity: 2, unitPrice: 2000000, total: 4000000 },
    ],
    subtotal: 18000000, status: 'paid', paidDate: '2026-04-04', dueDate: '2026-05-05',
  },
  {
    id: 'inv-021', clientId: 'cli-004', clientName: 'RedSur Telecomunicaciones', month: '2026-03', type: 'maintenance',
    items: [
      { description: 'Aire acondicionado precision 5kW', quantity: 1, unitPrice: 4200000, total: 4200000 },
      { description: 'Termostato digital', quantity: 1, unitPrice: 280000, total: 280000 },
    ],
    subtotal: 4480000, status: 'paid', paidDate: '2026-04-10', dueDate: '2026-04-05',
  },

  // ===== Conecta Mobile (cli-005) =====
  // Base + Mantenimiento = 8M + 2M = 10M/mes
  {
    id: 'inv-030', clientId: 'cli-005', clientName: 'Conecta Mobile', month: '2026-04', type: 'platform',
    items: [
      { description: 'Plataforma de monitoreo (precio fijo)', quantity: 1, unitPrice: 8000000, total: 8000000 },
      { description: 'Add-on Mantenimiento de Instalaciones', quantity: 1, unitPrice: 2000000, total: 2000000 },
    ],
    subtotal: 10000000, status: 'pending', dueDate: '2026-05-05',
  },
  {
    id: 'inv-031', clientId: 'cli-005', clientName: 'Conecta Mobile', month: '2026-03', type: 'maintenance',
    items: [
      { description: 'Cable tensor galvanizado 50m', quantity: 1, unitPrice: 320000, total: 320000 },
    ],
    subtotal: 320000, status: 'paid', paidDate: '2026-04-05', dueDate: '2026-04-05',
  },

  // ===== MarVerde Acuicultura (cli-008) =====
  // Base + AI + Mantenimiento + Soporte + Almacenamiento(4 infra) = 8M + 2M + 2M + 2M + 8M = 22M/mes
  {
    id: 'inv-040', clientId: 'cli-008', clientName: 'MarVerde Acuicultura', month: '2026-04', type: 'platform',
    items: [
      { description: 'Plataforma de monitoreo (precio fijo)', quantity: 1, unitPrice: 8000000, total: 8000000 },
      { description: 'Add-on AI', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Add-on Mantenimiento de Instalaciones', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Add-on Soporte y Servicio de Plataforma', quantity: 1, unitPrice: 2000000, total: 2000000 },
      { description: 'Almacenamiento de datos historicos (4 infra)', quantity: 4, unitPrice: 2000000, total: 8000000 },
    ],
    subtotal: 22000000, status: 'pending', dueDate: '2026-05-05',
  },
  {
    id: 'inv-041', clientId: 'cli-008', clientName: 'MarVerde Acuicultura', month: '2026-03', type: 'maintenance',
    items: [
      { description: 'Compuerta inox 8"', quantity: 1, unitPrice: 890000, total: 890000 },
      { description: 'Sello hidraulico', quantity: 1, unitPrice: 125000, total: 125000 },
    ],
    subtotal: 1015000, status: 'overdue', dueDate: '2026-04-05',
  },
];
