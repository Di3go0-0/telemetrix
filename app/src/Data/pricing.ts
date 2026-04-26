/**
 * Precios centralizados - editar pricing.json para cambiar valores.
 */
import pricingData from './pricing.json';

export const PRICING = {
  basicPerSite: pricingData.plans.basic.pricePerSite,
  plusPerSite: pricingData.plans.plus.pricePerSite,
  aiAddonPerSite: pricingData.addons.ai.pricePerSite,
  installationPerSite: pricingData.installation.perSite,
  installmentMonths: pricingData.installation.installments,
  contractYears: pricingData.contractYears,
} as const;

export const PLAN_INFO = pricingData.plans;
export const ADDON_INFO = pricingData.addons;
export const INSTALLATION_INFO = pricingData.installation;

/** Precio mensual de plataforma (sin instalacion) */
export const calculateMonthlyPrice = (
  tier: 'basic' | 'plus',
  sites: number,
  aiAddon: boolean,
): number => {
  const base = tier === 'plus' ? PRICING.plusPerSite : PRICING.basicPerSite;
  const ai = aiAddon ? PRICING.aiAddonPerSite : 0;
  return sites * (base + ai);
};

/** Cuota mensual de instalacion (solo primer year) */
export const calculateInstallationMonthly = (sites: number): number => {
  return Math.round((PRICING.installationPerSite * sites) / PRICING.installmentMonths);
};

/** Total mensual primer year (plataforma + instalacion) */
export const calculateFirstYearMonthly = (
  tier: 'basic' | 'plus',
  sites: number,
  aiAddon: boolean,
): number => {
  return calculateMonthlyPrice(tier, sites, aiAddon) + calculateInstallationMonthly(sites);
};
