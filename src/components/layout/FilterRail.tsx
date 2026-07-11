'use client';

import { useDashboardStore } from '@/store/useDashboardStore';
import { Search, Filter, X, Calendar, MapPin, Hash, Activity } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';

export function FilterRail() {
  const { filters, setFilter, resetFilters } = useDashboardStore();

  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col h-full shrink-0">
      <div className="p-3 flex items-center justify-between border-b border-border">
        <h2 className="text-sm font-heading font-semibold uppercase tracking-wider flex items-center gap-2">
          <Filter className="w-4 h-4 text-secondary" />
          Signals & Filters
        </h2>
        <Button variant="ghost" size="sm" className="h-6 text-xs px-2 hover:bg-destructive/20 hover:text-destructive" onClick={resetFilters}>
          Clear
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          
          {/* Keyword Search */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-muted-foreground uppercase">Target Keyword</label>
            <div className="relative">
              <Search className="absolute left-2 top-2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="e.g. OPERATION_ZERO" 
                className="pl-8 h-8 font-mono text-sm bg-background border-border"
                value={filters.keyword}
                onChange={(e) => setFilter('keyword', e.target.value)}
              />
            </div>
          </div>

          {/* Hashtags */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-muted-foreground uppercase">Hashtags</label>
            <div className="relative">
              <Hash className="absolute left-2 top-2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Add hashtag..." 
                className="pl-8 h-8 font-mono text-sm bg-background border-border"
              />
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {['#cyber', '#breach', '#leak'].map(tag => (
                <Badge key={tag} variant="secondary" className="text-[10px] font-mono cursor-pointer hover:bg-secondary/80">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <Separator className="bg-border" />

          {/* Source Platform */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-muted-foreground uppercase">Platform Source</label>
            <Select onValueChange={(val) => setFilter('sources', [...filters.sources, val])}>
              <SelectTrigger className="h-8 text-sm bg-background">
                <SelectValue placeholder="All Sources" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="twitter">Twitter / X</SelectItem>
                <SelectItem value="telegram">Telegram</SelectItem>
                <SelectItem value="reddit">Reddit</SelectItem>
                <SelectItem value="darkweb">Dark Web Forums</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date Range */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-muted-foreground uppercase">Timeframe</label>
            <Button variant="outline" className="w-full justify-start h-8 text-sm bg-background font-normal text-muted-foreground border-border">
              <Calendar className="mr-2 h-4 w-4" />
              Last 24 Hours
            </Button>
          </div>

          <Separator className="bg-border" />

          {/* Sentiment */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-muted-foreground uppercase">Sentiment</label>
            <Select onValueChange={(val) => setFilter('sentiment', val)}>
              <SelectTrigger className="h-8 text-sm bg-background">
                <SelectValue placeholder="Any Sentiment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="negative">Negative / Hostile</SelectItem>
                <SelectItem value="neutral">Neutral</SelectItem>
                <SelectItem value="positive">Positive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-muted-foreground uppercase">Region / Geozone</label>
            <div className="relative">
              <MapPin className="absolute left-2 top-2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Coordinates or City" 
                className="pl-8 h-8 font-mono text-sm bg-background border-border"
              />
            </div>
          </div>

        </div>
      </ScrollArea>
      
      <div className="p-3 border-t border-border">
        <Button className="w-full h-8 bg-secondary hover:bg-secondary/90 text-secondary-foreground">
          Apply Filters
        </Button>
      </div>
    </aside>
  );
}
