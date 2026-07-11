import { fetchWithFallback } from './api';
import { DashboardMetrics, ChartData } from '../types/api';
import { mockDashboardMetrics, mockChartData } from '../mocks/dashboard';

export const getDashboardMetrics = async (): Promise<DashboardMetrics> => {
  return fetchWithFallback<DashboardMetrics>('/dashboard/metrics', mockDashboardMetrics);
};

export const getChartData = async (): Promise<ChartData> => {
  return fetchWithFallback<ChartData>('/dashboard/charts', mockChartData);
};
