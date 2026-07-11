import { MediaItem } from '../types/api';

const possibleOcrTexts = [
  'CONFIDENTIAL - DO NOT DISTRIBUTE',
  'ADMIN DASHBOARD LOGIN',
  'Pass: Hunter2',
  'DB Connection String: mongodb://admin:secret@10.0.0.5',
  'TARGET ACQUIRED',
  'OPERATION_ZERO',
  'DEPLOYMENT SUCCESSFUL',
  'Access Denied'
];

const possibleObjects = [
  'Laptop', 'Monitor', 'Server Rack', 'Mobile Phone', 'ID Badge', 'Document', 'Firewall Appliance', 'Router'
];

const platforms = ['Telegram', 'Darkweb Forum', 'Twitter', 'Pastebin', 'Discord'];

export const generateMockMedia = (count: number): MediaItem[] => {
  const media: MediaItem[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const hasOcr = Math.random() > 0.5;
    const hasObjects = Math.random() > 0.4;
    const hasFaces = Math.random() > 0.7;

    const ocrText = hasOcr 
      ? [possibleOcrTexts[Math.floor(Math.random() * possibleOcrTexts.length)]]
      : [];

    const objectsDetected = hasObjects
      ? [possibleObjects[Math.floor(Math.random() * possibleObjects.length)], possibleObjects[Math.floor(Math.random() * possibleObjects.length)]]
      : [];

    media.push({
      id: `MEDIA-${i}`,
      type: Math.random() > 0.8 ? 'video' : 'image',
      url: `/placeholder-media-${i}.jpg`, // Just placeholders, UI can render icons or dummy divs
      thumbnail: `/placeholder-thumb-${i}.jpg`,
      platform: platforms[Math.floor(Math.random() * platforms.length)],
      timestamp: now - Math.floor(Math.random() * 48 * 60 * 60 * 1000), // last 48 hours
      ocrText,
      detectedFacesCount: hasFaces ? Math.floor(Math.random() * 5) + 1 : 0,
      objectsDetected: Array.from(new Set(objectsDetected)), // unique
      confidenceScore: Math.floor(Math.random() * 30) + 70 // 70 to 99
    });
  }

  return media;
};

export const mockMedia = generateMockMedia(12);
