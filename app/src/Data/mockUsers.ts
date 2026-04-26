import type { User } from '../Types';

export const mockUsers: User[] = [
  {
    id: 'usr-001',
    username: 'admin',
    password: 'admin123',
    name: 'Carlos Martinez',
    role: 'admin',
    company: 'Telemetrix',
  },
  {
    id: 'usr-002',
    username: 'telecom',
    password: 'telecom123',
    name: 'Laura Fernandez',
    role: 'telecom',
    company: 'TelcoNorte S.A.',
  },
  {
    id: 'usr-003',
    username: 'fishfarm',
    password: 'fish123',
    name: 'Miguel Torres',
    role: 'fishfarm-normal',
    company: 'AquaSur Piscifactorias',
  },
  {
    id: 'usr-004',
    username: 'premium',
    password: 'premium123',
    name: 'Ana Reyes',
    role: 'fishfarm-premium',
    company: 'OceanFresh Premium',
  },
];
