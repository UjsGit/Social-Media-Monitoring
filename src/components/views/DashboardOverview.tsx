'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EvidenceTable } from './EvidenceTable';
import { Activity, AlertTriangle, MessageSquare, TrendingUp } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { getDashboardMetrics } from '@/services/dashboard';
import { DashboardMetrics } from '@/types/api';
import { Skeleton } from '@/components/ui/skeleton';

export function DashboardOverview() {
  const [data, setData] = useState<DashboardMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    getDashboardMetrics()
      .then((metrics) => {
        if (mounted) setData(metrics);
      })
      .catch((err) => {
        if (mounted) setError(err);
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="grid grid-cols-4 gap-4 shrink-0">
        {isLoading || !data ? (
          <>
            <Skeleton className="h-28 w-full rounded-xl bg-card border border-border" />
            <Skeleton className="h-28 w-full rounded-xl bg-card border border-border" />
            <Skeleton className="h-28 w-full rounded-xl bg-card border border-border" />
            <Skeleton className="h-28 w-full rounded-xl bg-card border border-border" />
          </>
        ) : error ? (
          <div className="col-span-4 h-28 flex items-center justify-center border border-destructive rounded-xl text-destructive text-sm font-mono bg-destructive/10">
            Error loading metrics: {error.message}
          </div>
        ) : (
          <>
            <MetricCard title="Total Mentions" value={data.totalMentions.formatted} icon={<MessageSquare className="w-4 h-4 text-secondary" />} trend={data.totalMentions.trend} sparkline={data.sparklineData} />
            <MetricCard title="High Alerts" value={data.highAlerts.formatted} icon={<AlertTriangle className="w-4 h-4 text-destructive" />} trend={data.highAlerts.trend} alert sparkline={data.sparklineData} />
            <MetricCard title="Active Sources" value={data.activeSources.formatted} icon={<Activity className="w-4 h-4 text-primary" />} trend={data.activeSources.trend} sparkline={data.sparklineData} />
            <MetricCard title="Sentiment Shift" value={data.sentimentShift.formatted} icon={<TrendingUp className="w-4 h-4 text-destructive" />} trend={data.sentimentShift.trend} sparkline={data.sparklineData} />
          </>
        )}
      </div>

      <div className="flex-1 min-h-0 bg-card border border-border rounded-lg overflow-hidden flex flex-col">
        <div className="p-3 border-b border-border bg-card/50">
          <h3 className="text-sm font-heading font-semibold uppercase tracking-wider">Evidence Table</h3>
        </div>
        <div className="flex-1 overflow-auto">
          <EvidenceTable />
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon, trend, alert = false, sparkline }: any) {
  return (
    <Card className="bg-card/50 border-border">
      <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-xs font-heading uppercase text-muted-foreground">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="text-2xl font-mono font-bold">{value}</div>
        <div className="flex items-center justify-between mt-2">
          <p className={`text-[10px] font-mono ${alert ? 'text-destructive' : 'text-muted-foreground'}`}>
            {trend}
          </p>
          <div className="h-6 w-16 opacity-50">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sparkline}>
                <Line type="monotone" dataKey="value" stroke={alert ? 'var(--color-destructive)' : 'var(--color-primary)'} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
