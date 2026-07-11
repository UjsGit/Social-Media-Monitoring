'use client';

import { TopBar } from '@/components/layout/TopBar';
import { FilterRail } from '@/components/layout/FilterRail';
import { AlertsRail } from '@/components/layout/AlertsRail';
import { Workspace } from '@/components/layout/Workspace';
import { useDashboardStore } from '@/store/useDashboardStore';
import { DashboardOverview } from '@/components/views/DashboardOverview';
import { HierarchyView } from '@/components/views/HierarchyView';
import { MapView } from '@/components/views/MapView';
import { MediaView } from '@/components/views/MediaView';

export default function Home() {
  const viewMode = useDashboardStore((state) => state.viewMode);

  return (
    <>
      <TopBar />
      <div className="flex-1 flex overflow-hidden">
        <FilterRail />
        <Workspace>
          {viewMode === 'table' && <DashboardOverview />}
          {viewMode === 'cards' && <div className="p-8 text-muted-foreground text-center font-mono">Cards View (TBD)</div>}
          {viewMode === 'hierarchy' && <HierarchyView />}
          {viewMode === 'map' && <MapView />}
          {viewMode === 'timeline' && <div className="p-8 text-muted-foreground text-center font-mono">Timeline View (TBD)</div>}
          {viewMode === 'media' && <MediaView />}
        </Workspace>
        <AlertsRail />
      </div>
    </>
  );
}
