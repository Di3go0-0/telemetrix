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

// Facturas para clientes Plus (los que tienen mtto de instalaciones)
export const mockInvoices: Invoice[] = [
  // TelcoNorte - Plus sin AI - 4 sitios
  {
    id: 'inv-001', clientId: 'cli-001', clientName: 'TelcoNorte S.A.', month: '2026-04', type: 'platform',
    items: [{ description: 'Plan Plus x 4 sitios', quantity: 4, unitPrice: 580000, total: 2320000 }],
    subtotal: 2320000, status: 'pending', dueDate: '2026-05-05',
  },
  {
    id: 'inv-002', clientId: 'cli-001', clientName: 'TelcoNorte S.A.', month: '2026-04', type: 'maintenance',
    items: [
      { description: 'Reemplazo UPS 3kVA Rack', quantity: 1, unitPrice: 2850000, total: 2850000 },
      { description: 'Baterias 12V x4', quantity: 4, unitPrice: 170000, total: 680000 },
      { description: 'Mano de obra - Reparacion UPS', quantity: 1, unitPrice: 350000, total: 350000 },
    ],
    subtotal: 3880000, status: 'pending', dueDate: '2026-05-05',
  },
  {
    id: 'inv-003', clientId: 'cli-001', clientName: 'TelcoNorte S.A.', month: '2026-03', type: 'platform',
    items: [{ description: 'Plan Plus x 4 sitios', quantity: 4, unitPrice: 580000, total: 2320000 }],
    subtotal: 2320000, status: 'paid', paidDate: '2026-04-03', dueDate: '2026-04-05',
  },
  {
    id: 'inv-004', clientId: 'cli-001', clientName: 'TelcoNorte S.A.', month: '2026-03', type: 'maintenance',
    items: [
      { description: 'Filtros aire shelter x2', quantity: 2, unitPrice: 60000, total: 120000 },
      { description: 'Mano de obra - Revision trimestral', quantity: 1, unitPrice: 250000, total: 250000 },
    ],
    subtotal: 370000, status: 'paid', paidDate: '2026-04-03', dueDate: '2026-04-05',
  },
  {
    id: 'inv-005', clientId: 'cli-001', clientName: 'TelcoNorte S.A.', month: '2026-02', type: 'platform',
    items: [{ description: 'Plan Plus x 4 sitios', quantity: 4, unitPrice: 580000, total: 2320000 }],
    subtotal: 2320000, status: 'paid', paidDate: '2026-03-02', dueDate: '2026-03-05',
  },

  // OceanFresh Premium - Plus + AI - 3 sitios
  {
    id: 'inv-010', clientId: 'cli-003', clientName: 'OceanFresh Premium', month: '2026-04', type: 'platform',
    items: [
      { description: 'Plan Plus x 3 sitios', quantity: 3, unitPrice: 580000, total: 1740000 },
      { description: 'Add-on AI x 3 sitios', quantity: 3, unitPrice: 200000, total: 600000 },
    ],
    subtotal: 2340000, status: 'pending', dueDate: '2026-05-05',
  },
  {
    id: 'inv-011', clientId: 'cli-003', clientName: 'OceanFresh Premium', month: '2026-04', type: 'maintenance',
    items: [
      { description: 'Bomba O2 1HP', quantity: 1, unitPrice: 1450000, total: 1450000 },
      { description: 'Difusores ceramicos x6', quantity: 6, unitPrice: 60000, total: 360000 },
      { description: 'Mano de obra - Reparacion bomba', quantity: 1, unitPrice: 280000, total: 280000 },
    ],
    subtotal: 2090000, status: 'open', dueDate: '2026-05-05',
  },
  {
    id: 'inv-012', clientId: 'cli-003', clientName: 'OceanFresh Premium', month: '2026-03', type: 'platform',
    items: [
      { description: 'Plan Plus x 3 sitios', quantity: 3, unitPrice: 580000, total: 1740000 },
      { description: 'Add-on AI x 3 sitios', quantity: 3, unitPrice: 200000, total: 600000 },
    ],
    subtotal: 2340000, status: 'paid', paidDate: '2026-04-02', dueDate: '2026-04-05',
  },
  {
    id: 'inv-013', clientId: 'cli-003', clientName: 'OceanFresh Premium', month: '2026-03', type: 'maintenance',
    items: [
      { description: 'Malla filtrante 100 micras', quantity: 1, unitPrice: 180000, total: 180000 },
      { description: 'Empaque bomba recirculacion', quantity: 1, unitPrice: 45000, total: 45000 },
      { description: 'Mano de obra - Limpieza filtros', quantity: 1, unitPrice: 200000, total: 200000 },
    ],
    subtotal: 425000, status: 'paid', paidDate: '2026-04-02', dueDate: '2026-04-05',
  },

  // RedSur - Plus + AI - 2 sitios
  {
    id: 'inv-020', clientId: 'cli-004', clientName: 'RedSur Telecomunicaciones', month: '2026-04', type: 'platform',
    items: [
      { description: 'Plan Plus x 2 sitios', quantity: 2, unitPrice: 580000, total: 1160000 },
      { description: 'Add-on AI x 2 sitios', quantity: 2, unitPrice: 200000, total: 400000 },
    ],
    subtotal: 1560000, status: 'paid', paidDate: '2026-04-04', dueDate: '2026-05-05',
  },
  {
    id: 'inv-021', clientId: 'cli-004', clientName: 'RedSur Telecomunicaciones', month: '2026-03', type: 'maintenance',
    items: [
      { description: 'Aire acondicionado precision 5kW', quantity: 1, unitPrice: 4200000, total: 4200000 },
      { description: 'Termostato digital', quantity: 1, unitPrice: 280000, total: 280000 },
      { description: 'Mano de obra - Upgrade refrigeracion', quantity: 1, unitPrice: 450000, total: 450000 },
    ],
    subtotal: 4930000, status: 'paid', paidDate: '2026-04-10', dueDate: '2026-04-05',
  },

  // Conecta Mobile - Plus sin AI - 3 sitios
  {
    id: 'inv-030', clientId: 'cli-005', clientName: 'Conecta Mobile', month: '2026-04', type: 'platform',
    items: [{ description: 'Plan Plus x 3 sitios', quantity: 3, unitPrice: 580000, total: 1740000 }],
    subtotal: 1740000, status: 'pending', dueDate: '2026-05-05',
  },
  {
    id: 'inv-031', clientId: 'cli-005', clientName: 'Conecta Mobile', month: '2026-03', type: 'maintenance',
    items: [
      { description: 'Cable tensor galvanizado 50m', quantity: 1, unitPrice: 320000, total: 320000 },
      { description: 'Mano de obra - Inspeccion estructural', quantity: 1, unitPrice: 380000, total: 380000 },
    ],
    subtotal: 700000, status: 'paid', paidDate: '2026-04-05', dueDate: '2026-04-05',
  },

  // MarVerde - Plus + AI - 4 sitios
  {
    id: 'inv-040', clientId: 'cli-008', clientName: 'MarVerde Acuicultura', month: '2026-04', type: 'platform',
    items: [
      { description: 'Plan Plus x 4 sitios', quantity: 4, unitPrice: 580000, total: 2320000 },
      { description: 'Add-on AI x 4 sitios', quantity: 4, unitPrice: 200000, total: 800000 },
    ],
    subtotal: 3120000, status: 'pending', dueDate: '2026-05-05',
  },
  {
    id: 'inv-041', clientId: 'cli-008', clientName: 'MarVerde Acuicultura', month: '2026-03', type: 'maintenance',
    items: [
      { description: 'Compuerta inox 8"', quantity: 1, unitPrice: 890000, total: 890000 },
      { description: 'Sello hidraulico', quantity: 1, unitPrice: 125000, total: 125000 },
      { description: 'Mano de obra - Reparacion compuerta', quantity: 1, unitPrice: 300000, total: 300000 },
    ],
    subtotal: 1315000, status: 'overdue', dueDate: '2026-04-05',
  },
];
