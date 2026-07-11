'use client';

import Tree from 'react-d3-tree';
import { useEffect, useState } from 'react';
import { getHierarchy } from '@/services/hierarchy';
import { HierarchyNode } from '@/types/api';
import { Skeleton } from '@/components/ui/skeleton';
import { Loader2 } from 'lucide-react';

export function HierarchyView() {
  const [data, setData] = useState<HierarchyNode | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    getHierarchy()
      .then((res) => {
        if (mounted) setData(res);
      })
      .catch((err) => {
        if (mounted) setError(err);
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  const renderRectSvgNode = ({ nodeDatum, toggleNode }: any) => (
    <g>
      <rect 
        width="140" 
        height="50" 
        x="-70" 
        y="-25" 
        rx="4" 
        className="fill-card stroke-border stroke-2" 
        onClick={toggleNode} 
      />
      <text fill="var(--color-foreground)" strokeWidth="0" x="0" y="-5" textAnchor="middle" className="text-xs font-heading font-semibold">
        {nodeDatum.name}
      </text>
      {nodeDatum.attributes?.type && (
        <text fill="var(--color-secondary)" strokeWidth="0" x="0" y="12" textAnchor="middle" className="text-[10px] font-mono">
          {nodeDatum.attributes.type}
        </text>
      )}
    </g>
  );

  return (
    <div className="w-full h-full bg-background/50 border border-border rounded-lg relative overflow-hidden flex flex-col">
      <div className="absolute top-0 left-0 w-full p-3 border-b border-border bg-card/50 z-10 flex justify-between items-center">
        <h3 className="text-sm font-heading font-semibold uppercase tracking-wider">Relationship Hierarchy</h3>
      </div>
      <div className="flex-1 w-full h-full mt-10 relative flex items-center justify-center" id="treeWrapper">
        {isLoading ? (
          <div className="flex flex-col items-center gap-4 text-muted-foreground">
            <Loader2 className="w-8 h-8 animate-spin" />
            <span className="text-xs font-mono">Constructing entity graph...</span>
          </div>
        ) : error ? (
          <div className="text-destructive font-mono text-sm border border-destructive/50 bg-destructive/10 p-4 rounded-md">
            Error loading hierarchy data
          </div>
        ) : data ? (
          <Tree 
            data={data as any} 
            orientation="vertical"
            pathClassFunc={() => 'stroke-border stroke-2 fill-transparent'}
            renderCustomNodeElement={renderRectSvgNode}
            nodeSize={{ x: 200, y: 100 }}
            translate={{ x: 400, y: 50 }}
          />
        ) : (
          <div className="text-muted-foreground font-mono text-sm">No data available</div>
        )}
      </div>
    </div>
  );
}
