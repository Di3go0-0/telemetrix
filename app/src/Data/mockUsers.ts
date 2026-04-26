import type { User } from '../Types';

export const mockUsers: User[] = [
  {
    id: 'usr-001',
    username: 'admin',
    password: 'admin123',
    name: 'Diego Rincon',
    role: 'admin',
    company: 'Telemetrix',
  },
  {
    id: 'usr-002',
    username: 'telecom',
    password: 'telecom123',
    name: 'Alexander Castañeda',
    role: 'telecom',
    company: 'TelcoNorte S.A.',
  },
  {
    id: 'usr-003',
    username: 'fishfarm',
    password: 'fish123',
    name: 'Jhon Perdomo',
    role: 'fishfarm-normal',
    company: 'AquaSur Piscifactorias',
  },
  {
    id: 'usr-004',
    username: 'premium',
    password: 'premium123',
    name: 'Cristobal Ochoa',
    role: 'fishfarm-premium',
    company: 'OceanFresh Premium',
  },
  {
    id: 'usr-005',
    username: 'tecnico',
    password: 'tecnico123',
    name: 'Julio César López Betancurt',
    role: 'technician',
    company: 'Telemetrix',
  },
];
