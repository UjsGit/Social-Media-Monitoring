'use client';

import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';

const MapComponent = dynamic(
  () => import('./MapComponent'),
  { ssr: false, loading: () => <div className="w-full h-full flex items-center justify-center font-mono text-muted-foreground">Loading Map Engine...</div> }
);

export function MapView() {
  return (
    <div className="w-full h-full bg-background/50 border border-border rounded-lg relative overflow-hidden flex flex-col">
      <div className="absolute top-0 left-0 w-full p-3 border-b border-border bg-card/80 backdrop-blur-sm z-[1000] flex justify-between items-center">
        <h3 className="text-sm font-heading font-semibold uppercase tracking-wider">Geospatial Analysis</h3>
        <div className="text-xs font-mono text-muted-foreground">
          Showing 4 active hotspots
        </div>
      </div>
      <div className="flex-1 w-full h-full">
        <MapComponent />
      </div>
    </div>
  );
}
