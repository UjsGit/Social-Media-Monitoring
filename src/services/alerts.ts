import { fetchWithFallback } from './api';
import { Alert } from '../types/api';
import { mockAlerts } from '../mocks/alerts';

export const getAlerts = async (): Promise<Alert[]> => {
  return fetchWithFallback<Alert[]>('/alerts', mockAlerts);
};
