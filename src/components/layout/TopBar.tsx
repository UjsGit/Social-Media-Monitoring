'use client';

import { useDashboardStore } from '@/store/useDashboardStore';
import { Badge } from '@/components/ui/badge';
import { Search, Bell, Download, Settings, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

export function TopBar() {
  const status = useDashboardStore((state) => state.status);
  const [time, setTime] = useState<string>('00:00:00');

  useEffect(() => {
    setTime(new Date().toISOString().split('T')[1].split('.')[0]);
    const interval = setInterval(() => {
      setTime(new Date().toISOString().split('T')[1].split('.')[0]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-4">
        <h1 className="font-heading font-bold text-lg tracking-tight uppercase text-foreground">
          OSINT Console
        </h1>
        <Badge 
          variant="outline" 
          className={`font-mono uppercase text-xs rounded-sm border-2 ${
            status === 'live' ? 'border-primary text-primary animate-pulse' : 
            status === 'error' ? 'border-destructive text-destructive' : 
            'border-muted-foreground text-muted-foreground'
          }`}
        >
          {status === 'live' ? 'LIVE' : status}
        </Badge>
        <div className="text-xs font-mono text-muted-foreground hidden md:block">
          SYS_TIME: {time} Z
        </div>
      </div>

      <div className="flex items-center gap-4 flex-1 max-w-md mx-4">
        <div className="relative w-full">
          <Search className="absolute left-2.5 top-2 h-4 w-4 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Global search (Ctrl+K)..." 
            className="w-full bg-background border-border h-8 pl-8 text-sm font-mono placeholder:text-muted-foreground focus-visible:ring-primary"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={() => window.location.reload()} title="Refresh Data">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rotate-cw"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
          <Bell className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
          <Download className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
          <Settings className="h-4 w-4" />
        </Button>
        <div className="w-px h-6 bg-border mx-1" />
        <Button variant="ghost" size="icon" className="h-8 w-8 text-secondary hover:text-secondary-foreground rounded-full border border-border">
          <User className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
