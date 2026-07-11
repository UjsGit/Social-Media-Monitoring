import { MapIncident } from '../types/api';

const locationsData = [
  { pos: [51.505, -0.09], city: 'London', country: 'United Kingdom' },
  { pos: [40.7128, -74.0060], city: 'New York', country: 'United States' },
  { pos: [35.6895, 139.6917], city: 'Tokyo', country: 'Japan' },
  { pos: [52.5200, 13.4050], city: 'Berlin', country: 'Germany' },
  { pos: [55.7558, 37.6173], city: 'Moscow', country: 'Russia' },
  { pos: [39.9042, 116.4074], city: 'Beijing', country: 'China' },
  { pos: [37.7749, -122.4194], city: 'San Francisco', country: 'United States' },
  { pos: [43.6510, -79.3470], city: 'Toronto', country: 'Canada' },
  { pos: [25.2048, 55.2708], city: 'Dubai', country: 'United Arab Emirates' },
  { pos: [48.8566, 2.3522], city: 'Paris', country: 'France' },
  { pos: [-33.8688, 151.2093], city: 'Sydney', country: 'Australia' },
  { pos: [1.3521, 103.8198], city: 'Singapore', country: 'Singapore' },
  { pos: [19.0760, 72.8777], city: 'Mumbai', country: 'India' },
  { pos: [-23.5505, -46.6333], city: 'Sao Paulo', country: 'Brazil' },
  { pos: [30.0444, 31.2357], city: 'Cairo', country: 'Egypt' },
];

export const generateMapIncidents = (count: number): MapIncident[] => {
  const incidents: MapIncident[] = [];
  
  for (let i = 0; i < count; i++) {
    // Pick a base location and add slight randomization to spread them out
    const baseLoc = locationsData[Math.floor(Math.random() * locationsData.length)];
    const latOffset = (Math.random() - 0.5) * 5; // roughly 500km spread
    const lngOffset = (Math.random() - 0.5) * 5;
    
    const lat = baseLoc.pos[0] + latOffset;
    const lng = baseLoc.pos[1] + lngOffset;

    const intensities: ('critical' | 'high' | 'medium' | 'low')[] = ['critical', 'high', 'medium', 'low'];
    const intensity = intensities[Math.floor(Math.random() * intensities.length)];

    incidents.push({
      id: `MAP-${i}`,
      pos: [lat, lng],
      label: `${baseLoc.city} Cluster ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
      intensity,
      city: baseLoc.city,
      country: baseLoc.country,
      mentionCount: Math.floor(Math.random() * 1000) + 50,
      riskScore: Math.floor(Math.random() * 100)
    });
  }

  return incidents;
};

export const mockMapIncidents = generateMapIncidents(40);
