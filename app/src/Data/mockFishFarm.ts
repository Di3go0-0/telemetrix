import type { FishFarm, Alert, TimeSeriesPoint } from '../Types';

const generateTimeSeries = (days: number, base: number, variance: number): TimeSeriesPoint[] => {
  const points: TimeSeriesPoint[] = [];
  const now = new Date('2026-04-25');
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    points.push({
      timestamp: date.toISOString().split('T')[0],
      value: Math.round((base + (Math.random() - 0.5) * variance) * 100) / 100,
    });
  }
  return points;
};

const farmAlerts: Alert[] = [
  {
    id: 'alt-f01',
    title: 'Oxigeno bajo',
    message: 'Estanque Bravo registra niveles de oxigeno por debajo de 5 mg/L',
    severity: 'critical',
    timestamp: '2026-04-25T07:45:00',
    acknowledged: false,
    deviceName: 'Sensor O2 Estanque Bravo',
    deviceLocation: 'Region de los Lagos - Estanque Bravo',
    assignedTechnician: 'Andres Gutierrez',
  },
  {
    id: 'alt-f02',
    title: 'Temperatura elevada',
    message: 'Estanque Delta alcanza 23.5C - por encima del rango optimo',
    severity: 'warning',
    timestamp: '2026-04-25T10:20:00',
    acknowledged: false,
    deviceName: 'Sensor Temp. Estanque Delta',
    deviceLocation: 'Region de los Lagos - Estanque Delta',
    assignedTechnician: 'Maria Fernanda Lopez',
  },
  {
    id: 'alt-f03',
    title: 'pH fuera de rango',
    message: 'Estanque Charlie reporta pH de 8.8 - verificar sistema de filtrado',
    severity: 'warning',
    timestamp: '2026-04-24T16:30:00',
    acknowledged: true,
    deviceName: 'Sensor pH Estanque Charlie',
    deviceLocation: 'Region de los Lagos - Estanque Charlie',
    assignedTechnician: 'Andres Gutierrez',
  },
  {
    id: 'alt-f04',
    title: 'Mantenimiento de sensores',
    message: 'Calibracion trimestral de sensores programada para el 30 de abril',
    severity: 'info',
    timestamp: '2026-04-24T09:00:00',
    acknowledged: true,
    deviceName: 'Todos los sensores',
    deviceLocation: 'Region de los Lagos - Centro Acuicola',
    assignedTechnician: 'Andres Gutierrez',
  },
  {
    id: 'alt-f05',
    title: 'Turbidez alta',
    message: 'Estanque Echo presenta turbidez de 45 NTU - revisar filtros',
    severity: 'warning',
    timestamp: '2026-04-23T14:10:00',
    acknowledged: false,
    deviceName: 'Sensor Turbidez Estanque Echo',
    deviceLocation: 'Region de los Lagos - Estanque Echo',
    assignedTechnician: 'Maria Fernanda Lopez',
  },
];

export const mockFishFarm: FishFarm = {
  id: 'farm-001',
  name: 'AquaSur Centro Acuicola',
  location: 'Region de los Lagos, Chile',
  overallStatus: 'online',
  ponds: [
    {
      id: 'pond-001',
      name: 'Estanque Alpha',
      species: 'Trucha Arcoiris',
      capacity: 15000,
      currentStock: 12800,
      status: 'online',
      waterQuality: {
        temperature: 14.2,
        oxygen: 7.8,
        ph: 7.1,
        turbidity: 12,
        ammonia: 0.02,
        salinity: 0.5,
      },
      alerts: [],
      temperatureHistory: generateTimeSeries(30, 14, 3),
      oxygenHistory: generateTimeSeries(30, 7.5, 2),
      phHistory: generateTimeSeries(30, 7.1, 0.8),
    },
    {
      id: 'pond-002',
      name: 'Estanque Bravo',
      species: 'Salmon Atlantico',
      capacity: 20000,
      currentStock: 17500,
      status: 'degraded',
      waterQuality: {
        temperature: 15.8,
        oxygen: 4.6,
        ph: 7.3,
        turbidity: 18,
        ammonia: 0.05,
        salinity: 12.5,
      },
      alerts: [farmAlerts[0]],
      temperatureHistory: generateTimeSeries(30, 15.5, 3),
      oxygenHistory: generateTimeSeries(30, 5.2, 2.5),
      phHistory: generateTimeSeries(30, 7.3, 0.6),
    },
    {
      id: 'pond-003',
      name: 'Estanque Charlie',
      species: 'Trucha Arcoiris',
      capacity: 12000,
      currentStock: 10200,
      status: 'online',
      waterQuality: {
        temperature: 13.5,
        oxygen: 8.1,
        ph: 8.8,
        turbidity: 10,
        ammonia: 0.01,
        salinity: 0.4,
      },
      alerts: [farmAlerts[2]],
      temperatureHistory: generateTimeSeries(30, 13.5, 2.5),
      oxygenHistory: generateTimeSeries(30, 8, 1.5),
      phHistory: generateTimeSeries(30, 8.2, 1.2),
    },
    {
      id: 'pond-004',
      name: 'Estanque Delta',
      species: 'Salmon Coho',
      capacity: 18000,
      currentStock: 15300,
      status: 'online',
      waterQuality: {
        temperature: 23.5,
        oxygen: 6.9,
        ph: 7.0,
        turbidity: 15,
        ammonia: 0.03,
        salinity: 10.8,
      },
      alerts: [farmAlerts[1]],
      temperatureHistory: generateTimeSeries(30, 18, 8),
      oxygenHistory: generateTimeSeries(30, 7, 2),
      phHistory: generateTimeSeries(30, 7.0, 0.5),
    },
    {
      id: 'pond-005',
      name: 'Estanque Echo',
      species: 'Trucha Arcoiris',
      capacity: 10000,
      currentStock: 8400,
      status: 'maintenance',
      waterQuality: {
        temperature: 12.8,
        oxygen: 7.2,
        ph: 7.4,
        turbidity: 45,
        ammonia: 0.04,
        salinity: 0.6,
      },
      alerts: [farmAlerts[4]],
      temperatureHistory: generateTimeSeries(30, 13, 2),
      oxygenHistory: generateTimeSeries(30, 7.2, 1.8),
      phHistory: generateTimeSeries(30, 7.4, 0.7),
    },
  ],
};

export const mockFishFarmAlerts = farmAlerts;
