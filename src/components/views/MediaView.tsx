'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Camera, ScanFace, ScanText } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getMedia } from '@/services/media';
import { MediaItem } from '@/types/api';
import { Skeleton } from '@/components/ui/skeleton';

export function MediaView() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    getMedia()
      .then((data) => {
        if (mounted) setMedia(data);
      })
      .catch((err) => {
        if (mounted) setError(err);
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center p-4">
        <div className="border border-destructive bg-destructive/10 text-destructive p-4 rounded text-sm font-mono">
          Error loading media: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col gap-4 overflow-auto">
      <div className="grid grid-cols-3 gap-4">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="bg-card/50 border-border overflow-hidden">
              <Skeleton className="aspect-video w-full rounded-none" />
              <CardContent className="p-3">
                <div className="flex justify-between mb-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-12" />
                </div>
                <div className="flex gap-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-16" />
                </div>
              </CardContent>
            </Card>
          ))
        ) : media.length === 0 ? (
          <div className="col-span-3 text-center p-12 text-muted-foreground font-mono">No media found.</div>
        ) : (
          media.map((item) => (
            <Card key={item.id} className="bg-card/50 border-border overflow-hidden group cursor-pointer hover:border-primary/50 transition-colors">
              <div className="relative aspect-video bg-muted border-b border-border">
                {/* Placeholder for actual media */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <Camera className="w-8 h-8 text-muted-foreground opacity-50" />
                  <span className="absolute bottom-2 right-2 text-[8px] font-mono text-muted-foreground uppercase">{item.type}</span>
                </div>
                
                {/* Mock object/face detection box */}
                {item.detectedFacesCount > 0 && (
                  <div className="absolute top-1/4 left-1/3 w-1/4 h-1/2 border-2 border-primary/50 bg-primary/10 rounded-sm">
                    <span className="absolute -top-4 left-0 text-[8px] bg-primary/50 text-white px-1">Face</span>
                  </div>
                )}
              </div>
              <CardContent className="p-3">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-mono text-muted-foreground uppercase" title={item.id}>
                    {item.id.substring(0, 15)}...
                  </span>
                  <Badge variant="outline" className="text-[9px] h-4 font-mono">{item.confidenceScore}% MATCH</Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.detectedFacesCount > 0 && (
                    <Badge className="bg-secondary/20 text-secondary border-none text-[9px] px-1 h-4 gap-1">
                      <ScanFace className="w-2.5 h-2.5" /> {item.detectedFacesCount} Face{item.detectedFacesCount > 1 ? 's' : ''}
                    </Badge>
                  )}
                  {item.ocrText.length > 0 && (
                    <Badge className="bg-primary/20 text-primary border-none text-[9px] px-1 h-4 gap-1">
                      <ScanText className="w-2.5 h-2.5" /> OCR
                    </Badge>
                  )}
                  <span className="text-[8px] font-mono text-muted-foreground self-center ml-auto">
                    {item.platform}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
