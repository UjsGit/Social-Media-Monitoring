'use client';

import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import { useEffect, useState } from 'react';
import { getMapIncidents } from '@/services/map';
import { MapIncident } from '@/types/api';
import { Loader2 } from 'lucide-react';

// Fix for default marker icons in Leaflet with Next.js
const customIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export default function MapComponent() {
  const [incidents, setIncidents] = useState<MapIncident[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    getMapIncidents()
      .then((data) => {
        if (mounted) setIncidents(data);
      })
      .catch((err) => {
        if (mounted) setError(err);
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  if (isLoading) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#0f172a] text-muted-foreground gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <span className="text-xs font-mono uppercase tracking-widest">Acquiring Geospatial Data...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#0f172a]">
        <div className="border border-destructive bg-destructive/10 text-destructive p-4 rounded text-sm font-mono">
          Error loading map data: {error.message}
        </div>
      </div>
    );
  }

  return (
    <MapContainer 
      center={[35, -20]} 
      zoom={3} 
      style={{ height: '100%', width: '100%', backgroundColor: '#0f172a' }}
      zoomControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      {incidents.map((inc) => (
        <CircleMarker
          key={inc.id}
          center={inc.pos as [number, number]}
          radius={inc.intensity === 'critical' ? 12 : inc.intensity === 'high' ? 8 : 5}
          pathOptions={{ 
            color: inc.intensity === 'critical' ? '#ef4444' : inc.intensity === 'high' ? '#f59e0b' : '#14b8a6', 
            fillColor: inc.intensity === 'critical' ? '#ef4444' : inc.intensity === 'high' ? '#f59e0b' : '#14b8a6', 
            fillOpacity: 0.5 
          }}
        >
          <Popup className="bg-card text-card-foreground border-border rounded-md shadow-lg font-mono text-xs">
            <strong className="uppercase font-heading">{inc.label}</strong><br />
            Location: {inc.city}, {inc.country}<br />
            Status: {inc.intensity.toUpperCase()}<br />
            Mentions: {inc.mentionCount}<br />
            Risk Score: {inc.riskScore}
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
