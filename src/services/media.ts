import { fetchWithFallback } from './api';
import { MediaItem } from '../types/api';
import { mockMedia } from '../mocks/media';

export const getMedia = async (): Promise<MediaItem[]> => {
  return fetchWithFallback<MediaItem[]>('/media', mockMedia);
};
