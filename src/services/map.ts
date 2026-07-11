import { fetchWithFallback } from './api';
import { MapIncident } from '../types/api';
import { mockMapIncidents } from '../mocks/map';

export const getMapIncidents = async (): Promise<MapIncident[]> => {
  return fetchWithFallback<MapIncident[]>('/map/incidents', mockMapIncidents);
};
