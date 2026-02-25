"use client";

import React from 'react';
import { ProjectFile } from '@/lib/types';

interface CodeEditorProps {
  file: ProjectFile;
  onChange: (content: string) => void;
}

export function CodeEditor({ file, onChange }: CodeEditorProps) {
  return (
    <div className="flex-1 relative font-code bg-card flex flex-col overflow-hidden">
      <div className="flex-1 flex overflow-hidden">
        {/* Line Numbers Simulation */}
        <div className="w-12 bg-muted/20 border-r flex flex-col items-center pt-4 text-xs text-muted-foreground select-none">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="h-6 flex items-center justify-center">
              {i + 1}
            </div>
          ))}
        </div>
        
        <textarea
          value={file.content}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          className="flex-1 p-4 bg-transparent outline-none resize-none text-sm leading-6 code-editor-font"
          style={{
            tabSize: 2,
            whiteSpace: 'pre',
          }}
        />
      </div>
      
      {/* Editor Footer */}
      <div className="h-6 bg-muted/30 border-t flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
          <span>{file.language.toUpperCase()}</span>
          <span>UTF-8</span>
        </div>
        <div className="text-[10px] text-muted-foreground">
          Line 1, Column 1
        </div>
      </div>
    </div>
  );
}