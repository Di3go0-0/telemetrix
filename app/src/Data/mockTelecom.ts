import type { TelecomTower, MaintenanceEvent, Alert } from '../Types';
import type { TimeSeriesPoint } from '../Types';

const gen = (days: number, base: number, variance: number): TimeSeriesPoint[] => {
  const points: TimeSeriesPoint[] = [];
  const now = new Date('2026-04-25');
  for (let i = days; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    points.push({
      timestamp: d.toISOString().split('T')[0],
      value: Math.round((base + (Math.random() - 0.5) * variance) * 10) / 10,
    });
  }
  return points;
};

const alerts1: Alert[] = [
  { id: 'at-01', title: 'Temperatura elevada en rack', message: 'Temperatura interna alcanza 42��C en shelter - umbral maximo 45°C', severity: 'warning', timestamp: '2026-04-25T08:30:00', acknowledged: false, deviceName: 'Sensor Temp. Rack A', deviceLocation: 'Cerro Alto, Km 12 via Norte', assignedTechnician: 'Carlos Ramirez' },
  { id: 'at-02', title: 'Bateria baja', message: 'Nivel de bateria al 18% - generador de respaldo activado', severity: 'critical', timestamp: '2026-04-25T06:15:00', acknowledged: false, deviceName: 'UPS Principal Torre-001', deviceLocation: 'Cerro Alto, Km 12 via Norte', assignedTechnician: 'Carlos Ramirez' },
  { id: 'at-03', title: 'Vibracion anormal detectada', message: 'Acelerometro registra 4.2 mm/s - viento fuerte en la zona', severity: 'warning', timestamp: '2026-04-24T22:10:00', acknowledged: true, deviceName: 'Acelerometro Estructural', deviceLocation: 'Cerro Alto, Km 12 via Norte', assignedTechnician: 'Carlos Ramirez' },
  { id: 'at-04', title: 'Acceso no programado', message: 'Puerta del shelter abierta a las 03:45 sin registro de visita', severity: 'critical', timestamp: '2026-04-24T03:45:00', acknowledged: false, deviceName: 'Sensor Puerta Shelter', deviceLocation: 'Cerro Alto, Km 12 via Norte', assignedTechnician: 'Laura Mendoza' },
  { id: 'at-05', title: 'Mantenimiento preventivo', message: 'Revision trimestral de torre programada para el 28 de abril', severity: 'info', timestamp: '2026-04-23T09:00:00', acknowledged: true, deviceName: 'Torre Cerro Alto', deviceLocation: 'Cerro Alto, Km 12 via Norte', assignedTechnician: 'Carlos Ramirez' },
];

const alerts2: Alert[] = [
  { id: 'at-06', title: 'Falla electrica detectada', message: 'Corte de energia comercial - UPS activo, bateria al 95%', severity: 'warning', timestamp: '2026-04-25T10:20:00', acknowledged: false, deviceName: 'Medidor Energia AC', deviceLocation: 'Puerto Costa, Av. Marina 450', assignedTechnician: 'Laura Mendoza' },
  { id: 'at-07', title: 'Humedad alta', message: 'Humedad relativa al 88% dentro del shelter - verificar deshumidificador', severity: 'warning', timestamp: '2026-04-25T07:00:00', acknowledged: false, deviceName: 'Sensor Humedad Shelter', deviceLocation: 'Puerto Costa, Av. Marina 450', assignedTechnician: 'Laura Mendoza' },
  { id: 'at-08', title: 'Enlace degradado', message: 'Latencia de enlace principal sube a 45ms - perdida de paquetes 2.1%', severity: 'warning', timestamp: '2026-04-24T16:30:00', acknowledged: true, deviceName: 'Router Principal EB-002', deviceLocation: 'Puerto Costa, Av. Marina 450', assignedTechnician: 'Laura Mendoza' },
  { id: 'at-09', title: 'Combustible bajo', message: 'Nivel de combustible del generador al 22% - programar recarga', severity: 'warning', timestamp: '2026-04-24T11:00:00', acknowledged: false, deviceName: 'Sensor Nivel Combustible', deviceLocation: 'Puerto Costa, Av. Marina 450', assignedTechnician: 'Laura Mendoza' },
];

export const mockTelecomTowers: TelecomTower[] = [
  {
    id: 'tower-001',
    name: 'Torre Cerro Alto',
    location: 'Cerro Alto, Km 12 via Norte',
    region: 'Region Norte',
    type: 'torre',
    overallStatus: 'degraded',
    environment: {
      temperature: 42,
      humidity: 65,
      smokeDetected: false,
      floodDetected: false,
      temperatureHistory: gen(30, 35, 14),
      humidityHistory: gen(30, 62, 20),
    },
    energy: {
      voltage: 223,
      current: 18.5,
      consumption: 4.1,
      batteryLevel: 18,
      batteryHealth: 72,
      fuelLevel: 55,
      powerFailure: false,
      voltageHistory: gen(30, 222, 10),
      consumptionHistory: gen(30, 4.0, 1.5),
      batteryHistory: gen(30, 65, 50),
    },
    structure: {
      vibration: 4.2,
      tilt: 0.3,
      strain: 12,
      vibrationHistory: gen(30, 1.5, 4),
      tiltHistory: gen(30, 0.2, 0.3),
    },
    security: {
      doorOpen: false,
      motionDetected: false,
      cableIntrusionDetected: false,
      lastAccessTime: '2026-04-24T03:45:00',
      lastAccessBy: 'Desconocido',
      accessLog: [
        { timestamp: '2026-04-24T03:45:00', person: 'Desconocido', action: 'Apertura de puerta' },
        { timestamp: '2026-04-22T09:30:00', person: 'Roberto Diaz', action: 'Mantenimiento programado' },
        { timestamp: '2026-04-18T14:15:00', person: 'Maria Gonzalez', action: 'Revision de energia' },
      ],
    },
    equipment: {
      antennas: [
        { id: 'ant-001', name: 'ANT-001 (900MHz)', status: 'online', signalStrength: -62, bandwidth: 450, uptime: 99.7, signalHistory: gen(30, -62, 10), bandwidthHistory: gen(30, 420, 80) },
        { id: 'ant-002', name: 'ANT-002 (1800MHz)', status: 'online', signalStrength: -58, bandwidth: 380, uptime: 99.9, signalHistory: gen(30, -58, 8), bandwidthHistory: gen(30, 360, 60) },
        { id: 'ant-003', name: 'ANT-003 (2600MHz)', status: 'degraded', signalStrength: -87, bandwidth: 180, uptime: 94.2, signalHistory: gen(30, -82, 12), bandwidthHistory: gen(30, 200, 60) },
      ],
      routerStatus: 'online',
      routerCpu: 67,
      routerMemory: 74,
      routerTemperature: 58,
      linkLatency: 12,
      linkPacketLoss: 0.1,
      cpuHistory: gen(30, 55, 30),
      latencyHistory: gen(30, 14, 10),
    },
    alerts: [alerts1[0], alerts1[1], alerts1[2], alerts1[3], alerts1[4]],
    lastMaintenance: '2026-03-15',
    nextMaintenance: '2026-04-28',
  },
  {
    id: 'tower-002',
    name: 'Estacion Base Puerto Costa',
    location: 'Zona Industrial, Puerto Costa',
    region: 'Region Sur',
    type: 'estacion-base',
    overallStatus: 'online',
    environment: {
      temperature: 28,
      humidity: 88,
      smokeDetected: false,
      floodDetected: false,
      temperatureHistory: gen(30, 27, 8),
      humidityHistory: gen(30, 82, 15),
    },
    energy: {
      voltage: 218,
      current: 22.3,
      consumption: 4.9,
      batteryLevel: 95,
      batteryHealth: 89,
      fuelLevel: 22,
      powerFailure: true,
      voltageHistory: gen(30, 220, 12),
      consumptionHistory: gen(30, 4.8, 1.8),
      batteryHistory: gen(30, 88, 20),
    },
    structure: {
      vibration: 0.8,
      tilt: 0.1,
      strain: 5,
      vibrationHistory: gen(30, 0.7, 1),
      tiltHistory: gen(30, 0.1, 0.15),
    },
    security: {
      doorOpen: false,
      motionDetected: false,
      cableIntrusionDetected: false,
      lastAccessTime: '2026-04-23T10:00:00',
      lastAccessBy: 'Carlos Ruiz',
      accessLog: [
        { timestamp: '2026-04-23T10:00:00', person: 'Carlos Ruiz', action: 'Recarga de combustible' },
        { timestamp: '2026-04-20T08:45:00', person: 'Maria Gonzalez', action: 'Revision de humedad' },
        { timestamp: '2026-04-15T11:30:00', person: 'Roberto Diaz', action: 'Mantenimiento preventivo' },
      ],
    },
    equipment: {
      antennas: [
        { id: 'ant-004', name: 'ANT-004 (700MHz)', status: 'online', signalStrength: -55, bandwidth: 520, uptime: 99.8, signalHistory: gen(30, -55, 6), bandwidthHistory: gen(30, 500, 50) },
        { id: 'ant-005', name: 'ANT-005 (1900MHz)', status: 'online', signalStrength: -60, bandwidth: 410, uptime: 99.4, signalHistory: gen(30, -60, 8), bandwidthHistory: gen(30, 400, 55) },
      ],
      routerStatus: 'online',
      routerCpu: 45,
      routerMemory: 58,
      routerTemperature: 42,
      linkLatency: 45,
      linkPacketLoss: 2.1,
      cpuHistory: gen(30, 42, 20),
      latencyHistory: gen(30, 25, 35),
    },
    alerts: [alerts2[0], alerts2[1], alerts2[2], alerts2[3]],
    lastMaintenance: '2026-04-15',
    nextMaintenance: '2026-05-15',
  },
];

export const mockTelecomAlerts: Alert[] = [...alerts1, ...alerts2];

export const mockMaintenanceEvents: MaintenanceEvent[] = [
  { id: 'mnt-001', towerId: 'tower-001', towerName: 'Torre Cerro Alto', type: 'preventive', status: 'scheduled', scheduledDate: '2026-04-28', description: 'Revision trimestral: calibracion de sensores, limpieza de filtros de aire, inspeccion de cableado', technician: 'Roberto Diaz', category: 'general' },
  { id: 'mnt-002', towerId: 'tower-001', towerName: 'Torre Cerro Alto', type: 'corrective', status: 'scheduled', scheduledDate: '2026-04-26', description: 'Reemplazo de banco de baterias - degradacion al 72% de salud', technician: 'Maria Gonzalez', category: 'energia' },
  { id: 'mnt-003', towerId: 'tower-001', towerName: 'Torre Cerro Alto', type: 'emergency', status: 'in-progress', scheduledDate: '2026-04-25', description: 'Investigacion de acceso no autorizado - revision de cerraduras y sistema de alarma', technician: 'Carlos Ruiz', category: 'seguridad' },
  { id: 'mnt-004', towerId: 'tower-002', towerName: 'Estacion Base Puerto Costa', type: 'corrective', status: 'scheduled', scheduledDate: '2026-04-27', description: 'Reparacion de deshumidificador - humedad al 88% dentro del shelter', technician: 'Roberto Diaz', category: 'ambiente' },
  { id: 'mnt-005', towerId: 'tower-002', towerName: 'Estacion Base Puerto Costa', type: 'preventive', status: 'scheduled', scheduledDate: '2026-04-30', description: 'Recarga de combustible de generador y prueba de transferencia automatica', technician: 'Carlos Ruiz', category: 'energia' },
  { id: 'mnt-006', towerId: 'tower-001', towerName: 'Torre Cerro Alto', type: 'preventive', status: 'completed', scheduledDate: '2026-03-15', completedDate: '2026-03-15', description: 'Inspeccion estructural de torre: tension de cables, inclinacion, estado de anclajes', technician: 'Roberto Diaz', category: 'estructura' },
  { id: 'mnt-007', towerId: 'tower-002', towerName: 'Estacion Base Puerto Costa', type: 'preventive', status: 'completed', scheduledDate: '2026-04-15', completedDate: '2026-04-15', description: 'Mantenimiento preventivo general completado sin novedades', technician: 'Maria Gonzalez', category: 'general' },
  { id: 'mnt-008', towerId: 'tower-001', towerName: 'Torre Cerro Alto', type: 'corrective', status: 'completed', scheduledDate: '2026-02-20', completedDate: '2026-02-21', description: 'Reemplazo de modulo de transmision ANT-003 por degradacion de senal', technician: 'Maria Gonzalez', category: 'equipos' },
];
