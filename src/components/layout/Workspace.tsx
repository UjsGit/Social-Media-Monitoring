'use client';

import { useDashboardStore } from '@/store/useDashboardStore';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Activity, LayoutGrid, List, Network, Map as MapIcon, Image as ImageIcon } from 'lucide-react';

export function Workspace({ children }: { children: React.ReactNode }) {
  const { viewMode, setViewMode } = useDashboardStore();

  return (
    <main className="flex-1 flex flex-col min-w-0 bg-background overflow-hidden relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3341551a_1px,transparent_1px),linear-gradient(to_bottom,#3341551a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      <div className="h-12 border-b border-border bg-card/80 backdrop-blur-md px-4 flex items-center justify-between z-10 shrink-0">
        <Tabs value={viewMode} onValueChange={(v: any) => setViewMode(v)} className="w-full">
          <TabsList className="bg-background border border-border h-8">
            <TabsTrigger value="table" className="text-xs font-mono uppercase data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground">
              <List className="w-3.5 h-3.5 mr-1.5" /> Table
            </TabsTrigger>
            <TabsTrigger value="cards" className="text-xs font-mono uppercase data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground">
              <LayoutGrid className="w-3.5 h-3.5 mr-1.5" /> Cards
            </TabsTrigger>
            <TabsTrigger value="hierarchy" className="text-xs font-mono uppercase data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground">
              <Network className="w-3.5 h-3.5 mr-1.5" /> Hierarchy
            </TabsTrigger>
            <TabsTrigger value="map" className="text-xs font-mono uppercase data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground">
              <MapIcon className="w-3.5 h-3.5 mr-1.5" /> Map
            </TabsTrigger>
            <TabsTrigger value="timeline" className="text-xs font-mono uppercase data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground">
              <Activity className="w-3.5 h-3.5 mr-1.5" /> Timeline
            </TabsTrigger>
            <TabsTrigger value="media" className="text-xs font-mono uppercase data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground">
              <ImageIcon className="w-3.5 h-3.5 mr-1.5" /> Media
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      <div className="flex-1 overflow-auto z-10 p-4">
        {children}
      </div>
    </main>
  );
}
