import { fetchWithFallback } from './api';
import { HierarchyNode } from '../types/api';
import { mockHierarchy } from '../mocks/hierarchy';

export const getHierarchy = async (): Promise<HierarchyNode> => {
  return fetchWithFallback<HierarchyNode>('/hierarchy', mockHierarchy);
};
