import type { TimeSeriesPoint } from './common';

export interface AIRecommendation {
  id: string;
  category: 'feeding' | 'water' | 'stocking' | 'maintenance' | 'general';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  estimatedImpact: string;
}

export interface ResourceAnalysis {
  feedEfficiency: number;
  energyUsage: number;
  waterUsage: number;
  feedUsageTrend: TimeSeriesPoint[];
  energyTrend: TimeSeriesPoint[];
  costBreakdown: { category: string; amount: number; percentage: number }[];
}

export interface AIPrediction {
  metric: string;
  currentValue: number;
  predictedValue: number;
  confidence: number;
  timeframe: string;
  trend: 'up' | 'down' | 'stable';
}

export interface AIReport {
  id: string;
  farmId: string;
  month: string;
  generatedAt: string;
  summary: string;
  healthScore: number;
  recommendations: AIRecommendation[];
  resourceAnalysis: ResourceAnalysis;
  predictions: AIPrediction[];
}
