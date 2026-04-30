/**
 * Precios centralizados - editar pricing.json para cambiar valores.
 */
import pricingData from './pricing.json';

export const PRICING = {
  platformMonthly: pricingData.plans.basic.monthlyPrice,
  aiMonthly: pricingData.addons.ai.monthlyPrice,
  maintenanceMonthly: pricingData.addons.maintenance.monthlyPrice,
  platformSupportMonthly: pricingData.addons.platformSupport.monthlyPrice,
  platformSupportActivationMonths: pricingData.addons.platformSupport.activationMonths,
  storagePerInfra: pricingData.addons.storage.monthlyPricePerInfra,
  installWithoutDevices: pricingData.installation.withoutDevices,
  installWithDevices: pricingData.installation.withDevices,
  installmentMonths: pricingData.installation.installments,
  discountTwo: pricingData.installation.discounts.twoInstallations,
  discountThreePlus: pricingData.installation.discounts.threeOrMore,
  contractYears: pricingData.contractYears,
} as const;

export const PLAN_INFO = pricingData.plans;
export const ADDON_INFO = pricingData.addons;
export const INSTALLATION_INFO = pricingData.installation;
export const WARRANTY_INFO = pricingData.warranties;

/** Descuento por volumen de instalaciones */
export const getInstallationDiscount = (installations: number): number => {
  if (installations >= 3) return PRICING.discountThreePlus;
  if (installations === 2) return PRICING.discountTwo;
  return 0;
};

/** Costo total de instalacion (antes de dividir en cuotas) */
export const calculateInstallationTotal = (
  installations: number,
  withDevices: boolean,
): number => {
  const unitPrice = withDevices ? PRICING.installWithDevices : PRICING.installWithoutDevices;
  const subtotal = unitPrice * installations;
  const discount = getInstallationDiscount(installations);
  return Math.round(subtotal * (1 - discount));
};

/** Cuota mensual de instalacion (solo primer año, 12 cuotas) */
export const calculateInstallationMonthly = (
  installations: number,
  withDevices: boolean,
): number => {
  return Math.round(calculateInstallationTotal(installations, withDevices) / PRICING.installmentMonths);
};

/** Precio mensual de plataforma + addons fijos (sin instalacion ni almacenamiento) */
export const calculateMonthlyPrice = (
  aiAddon: boolean,
  maintenanceAddon: boolean,
  platformSupportAddon = false,
): number => {
  let total = PRICING.platformMonthly;
  if (aiAddon) total += PRICING.aiMonthly;
  if (maintenanceAddon) total += PRICING.maintenanceMonthly;
  if (platformSupportAddon) total += PRICING.platformSupportMonthly;
  return total;
};

/** Costo mensual de almacenamiento segun cantidad de infraestructuras */
export const calculateStorageMonthly = (infraCount: number): number => {
  return PRICING.storagePerInfra * infraCount;
};

/** Total mensual primer año (plataforma + addons + instalacion + almacenamiento) */
export const calculateFirstYearMonthly = (
  installations: number,
  withDevices: boolean,
  aiAddon: boolean,
  maintenanceAddon: boolean,
  platformSupportAddon = false,
  storageInfraCount = 0,
): number => {
  return calculateMonthlyPrice(aiAddon, maintenanceAddon, platformSupportAddon)
    + calculateInstallationMonthly(installations, withDevices)
    + calculateStorageMonthly(storageInfraCount);
};
