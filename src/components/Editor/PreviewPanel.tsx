"use client";

import React, { useState, useEffect } from 'react';
import { ProjectFile } from '@/lib/types';
import { 
  RefreshCcw, 
  ExternalLink, 
  Monitor, 
  Smartphone, 
  Tablet,
  Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PreviewPanelProps {
  files: ProjectFile[];
}

export function PreviewPanel({ files }: PreviewPanelProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <div className="flex-1 flex flex-col bg-muted/40 p-4">
      {/* Browser Bar */}
      <div className="h-12 bg-background border rounded-t-xl flex items-center px-4 gap-4 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400/30" />
          <div className="w-3 h-3 rounded-full bg-amber-400/30" />
          <div className="w-3 h-3 rounded-full bg-emerald-400/30" />
        </div>
        <div className="flex-1 bg-muted rounded-md h-7 flex items-center px-3 gap-2 text-xs text-muted-foreground max-w-md">
          <Globe className="w-3 h-3" />
          <span>localhost:3000/</span>
        </div>
        <div className="flex items-center gap-1 border-l pl-4">
          <Button 
            variant="ghost" 
            size="icon" 
            className={cn("h-8 w-8", device === 'desktop' && "bg-accent/10 text-accent")}
            onClick={() => setDevice('desktop')}
          >
            <Monitor className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className={cn("h-8 w-8", device === 'tablet' && "bg-accent/10 text-accent")}
            onClick={() => setDevice('tablet')}
          >
            <Tablet className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className={cn("h-8 w-8", device === 'mobile' && "bg-accent/10 text-accent")}
            onClick={() => setDevice('mobile')}
          >
            <Smartphone className="w-4 h-4" />
          </Button>
          <div className="w-px h-4 bg-border mx-1" />
          <Button 
            variant="ghost" 
            size="icon" 
            className={cn("h-8 w-8", isRefreshing && "animate-spin")}
            onClick={handleRefresh}
          >
            <RefreshCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Render Area */}
      <div className="flex-1 bg-white border-x border-b rounded-b-xl relative overflow-hidden flex justify-center p-4">
        <div 
          className={cn(
            "bg-white shadow-2xl transition-all duration-500 overflow-auto border-4 border-muted",
            device === 'desktop' ? "w-full h-full" : 
            device === 'tablet' ? "w-[768px] h-full" : 
            "w-[375px] h-[667px] self-center rounded-3xl"
          )}
        >
          {isRefreshing ? (
            <div className="w-full h-full flex items-center justify-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
                <span className="text-sm font-medium text-muted-foreground">Updating Preview...</span>
              </div>
            </div>
          ) : (
            <div className="p-8 space-y-6">
              <div className="flex items-center justify-between border-b pb-4">
                <div className="w-32 h-8 bg-muted animate-pulse-subtle rounded" />
                <div className="flex gap-4">
                  <div className="w-12 h-4 bg-muted animate-pulse-subtle rounded" />
                  <div className="w-12 h-4 bg-muted animate-pulse-subtle rounded" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="w-3/4 h-12 bg-muted animate-pulse-subtle rounded" />
                <div className="w-full h-4 bg-muted/50 animate-pulse-subtle rounded" />
                <div className="w-5/6 h-4 bg-muted/50 animate-pulse-subtle rounded" />
              </div>
              <div className="grid grid-cols-3 gap-4 pt-8">
                <div className="aspect-square bg-muted/30 rounded-xl" />
                <div className="aspect-square bg-muted/30 rounded-xl" />
                <div className="aspect-square bg-muted/30 rounded-xl" />
              </div>
              
              <div className="bg-accent/5 p-6 rounded-2xl border border-accent/10 mt-12 text-center space-y-3">
                <h3 className="font-bold text-accent">Interactive Prototype</h3>
                <p className="text-sm text-accent/60">
                  This is a high-fidelity mock of your generated code. 
                  In production, this panel would render your React components using a virtual sandbox.
                </p>
                <Button variant="outline" size="sm" className="border-accent/20 text-accent hover:bg-accent/10">
                  Try Action
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}