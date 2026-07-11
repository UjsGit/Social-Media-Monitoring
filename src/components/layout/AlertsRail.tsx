'use client';

import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Clock, Activity, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';
import { getAlerts } from '@/services/alerts';
import { Alert } from '@/types/api';

export function AlertsRail() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    getAlerts()
      .then((data) => {
        if (mounted) setAlerts(data);
      })
      .catch((err) => {
        if (mounted) setError(err);
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  const newAlertsCount = alerts.filter(a => a.status === 'new').length;

  return (
    <aside className="w-72 border-l border-border bg-card flex flex-col h-full shrink-0">
      <div className="p-3 flex items-center justify-between border-b border-border">
        <h2 className="text-sm font-heading font-semibold uppercase tracking-wider flex items-center gap-2 text-destructive">
          <AlertTriangle className="w-4 h-4" />
          Active Alerts
        </h2>
        {!isLoading && !error && newAlertsCount > 0 && (
          <Badge variant="destructive" className="h-5 px-1.5 text-[10px] font-mono">{newAlertsCount} NEW</Badge>
        )}
      </div>

      <ScrollArea className="flex-1 p-2">
        <div className="space-y-2">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="p-3 rounded-md border border-border bg-background/50">
                <div className="flex items-start justify-between mb-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-12" />
                </div>
                <Skeleton className="h-5 w-full mb-3" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 flex-1" />
                  <Skeleton className="h-6 w-16" />
                </div>
              </div>
            ))
          ) : error ? (
            <div className="p-3 rounded-md border border-destructive text-destructive text-xs font-mono text-center">
              Error loading alerts
            </div>
          ) : alerts.length === 0 ? (
            <div className="p-3 rounded-md border border-border text-muted-foreground text-xs font-mono text-center">
              No active alerts
            </div>
          ) : (
            alerts.map(alert => (
              <div 
                key={alert.id} 
                className="p-3 rounded-md border border-border bg-background/50 hover:bg-background transition-colors cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <AlertCircle className={`w-3.5 h-3.5 ${alert.severity === 'critical' ? 'text-destructive' : alert.severity === 'high' ? 'text-orange-500' : 'text-primary'}`} />
                    <span className="text-[10px] font-mono uppercase text-muted-foreground">{alert.source}</span>
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {alert.time}
                  </span>
                </div>
                
                <h4 className="text-sm font-medium mb-2 group-hover:text-primary transition-colors leading-tight">
                  {alert.title}
                </h4>
                
                <div className="flex items-center gap-2 mt-3">
                  <Button variant="secondary" size="sm" className="h-6 text-[10px] uppercase font-mono px-2 flex-1">
                    Acknowledge
                  </Button>
                  <Button variant="outline" size="sm" className="h-6 text-[10px] uppercase font-mono px-2">
                    Investigate
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-6">
          <div className="px-2 mb-2 flex items-center justify-between">
            <h3 className="text-xs font-heading uppercase text-muted-foreground">Activity Feed</h3>
            <Activity className="w-3 h-3 text-muted-foreground" />
          </div>
          <div className="space-y-3 px-2">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 shrink-0" />
                <div className="text-xs text-muted-foreground">
                  <span className="text-foreground font-medium">System</span> detected anomalous entity relationship in cluster <span className="font-mono">#{8090+i}</span>.
                  <div className="text-[9px] font-mono mt-1 opacity-50">1{i}m ago</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>
    </aside>
  );
}
