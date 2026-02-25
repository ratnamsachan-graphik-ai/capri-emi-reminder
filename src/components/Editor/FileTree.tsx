"use client";

import React from 'react';
import { ProjectFile } from '@/lib/types';
import { 
  FileCode, 
  Folder, 
  ChevronRight, 
  ChevronDown, 
  FileJson, 
  FileType,
  Hash
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileTreeProps {
  files: ProjectFile[];
  activeFilePath: string | null;
  onSelect: (path: string) => void;
}

export function FileTree({ files, activeFilePath, onSelect }: FileTreeProps) {
  // Simple grouping logic for a flat file list
  const getIcon = (path: string) => {
    if (path.endsWith('.tsx') || path.endsWith('.ts')) return <FileType className="w-4 h-4 text-blue-400" />;
    if (path.endsWith('.json')) return <FileJson className="w-4 h-4 text-orange-400" />;
    if (path.endsWith('.css')) return <Hash className="w-4 h-4 text-pink-400" />;
    return <FileCode className="w-4 h-4 text-muted-foreground" />;
  };

  // Group files by directories
  const structure: Record<string, string[]> = {};
  files.forEach(f => {
    const parts = f.path.split('/');
    const dir = parts.length > 1 ? parts.slice(0, -1).join('/') : 'root';
    if (!structure[dir]) structure[dir] = [];
    structure[dir].push(f.path);
  });

  return (
    <div className="flex-1 overflow-y-auto py-2">
      {Object.entries(structure).map(([dir, pathList]) => (
        <div key={dir} className="space-y-1">
          {dir !== 'root' && (
            <div className="flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-muted-foreground/70">
              <Folder className="w-3.5 h-3.5" />
              <span>{dir.toUpperCase()}</span>
            </div>
          )}
          {pathList.map(path => {
            const fileName = path.split('/').pop()!;
            const isActive = activeFilePath === path;
            
            return (
              <button
                key={path}
                onClick={() => onSelect(path)}
                className={cn(
                  "w-full flex items-center gap-2 px-6 py-2 text-sm transition-colors",
                  isActive 
                    ? "bg-primary/10 text-primary border-r-2 border-primary" 
                    : "hover:bg-muted/50 text-muted-foreground hover:text-foreground"
                )}
              >
                {getIcon(path)}
                <span className="truncate">{fileName}</span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}