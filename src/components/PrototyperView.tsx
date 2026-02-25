"use client";

import React, { useState, useEffect } from 'react';
import { ProjectFile } from '@/lib/types';
import { FileTree } from './Editor/FileTree';
import { CodeEditor } from './Editor/CodeEditor';
import { PreviewPanel } from './Editor/PreviewPanel';
import { ChatSidebar } from './Editor/ChatSidebar';
import { Button } from './ui/button';
import { 
  Download, 
  Play, 
  Settings, 
  ChevronLeft, 
  PanelLeftClose, 
  PanelLeft,
  Share2,
  ExternalLink,
  Code
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PrototyperViewProps {
  initialFiles: ProjectFile[];
}

export function PrototyperView({ initialFiles }: PrototyperViewProps) {
  const [files, setFiles] = useState<ProjectFile[]>(initialFiles);
  const [activeFilePath, setActiveFilePath] = useState<string | null>(initialFiles[0]?.path || null);
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'split' | 'code' | 'preview'>('split');

  const activeFile = files.find(f => f.path === activeFilePath);

  const handleUpdateContent = (path: string, content: string) => {
    setFiles(prev => prev.map(f => f.path === path ? { ...f, content } : f));
  };

  const handleExport = () => {
    // Basic export simulation - usually would use JSZip
    const data = JSON.stringify(files, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nextdraft-project.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddComponent = (componentCode: string, fileName: string) => {
    const newPath = `components/${fileName}.tsx`;
    const newFile: ProjectFile = {
      path: newPath,
      content: componentCode,
      language: 'typescript'
    };
    setFiles(prev => [...prev, newFile]);
    setActiveFilePath(newPath);
  };

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      {/* Top Header */}
      <header className="h-14 border-b bg-card flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
              ND
            </div>
            <span className="font-bold text-lg hidden sm:block">NextDraft <span className="text-muted-foreground font-medium">Studio</span></span>
          </div>
          <div className="h-4 w-px bg-border mx-2 hidden sm:block" />
          <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-md">
            <Button 
              variant={viewMode === 'code' ? 'secondary' : 'ghost'} 
              size="sm" 
              className="h-8 gap-2"
              onClick={() => setViewMode('code')}
            >
              <Code className="w-4 h-4" />
              <span className="hidden md:block">Code</span>
            </Button>
            <Button 
              variant={viewMode === 'split' ? 'secondary' : 'ghost'} 
              size="sm" 
              className="h-8 gap-2"
              onClick={() => setViewMode('split')}
            >
              <PanelLeft className="w-4 h-4 rotate-90" />
              <span className="hidden md:block">Split</span>
            </Button>
            <Button 
              variant={viewMode === 'preview' ? 'secondary' : 'ghost'} 
              size="sm" 
              className="h-8 gap-2"
              onClick={() => setViewMode('preview')}
            >
              <Play className="w-4 h-4" />
              <span className="hidden md:block">Preview</span>
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2 hidden md:flex">
            <Share2 className="w-4 h-4" />
            Share
          </Button>
          <Button variant="outline" size="sm" className="gap-2" onClick={handleExport}>
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button size="sm" className="gap-2 bg-accent hover:bg-accent/90">
            <Play className="w-4 h-4 fill-white" />
            Deploy
          </Button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 min-h-0 relative">
        {/* Left Sidebar - File Tree */}
        <aside 
          className={cn(
            "border-r bg-sidebar transition-all duration-300 ease-in-out shrink-0 overflow-hidden flex flex-col",
            leftSidebarOpen ? "w-64" : "w-0"
          )}
        >
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Files</h2>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <Settings className="w-3.5 h-3.5" />
            </Button>
          </div>
          <FileTree 
            files={files} 
            activeFilePath={activeFilePath} 
            onSelect={setActiveFilePath} 
          />
        </aside>

        {/* Workspace Toggle Handle */}
        <button 
          onClick={() => setLeftSidebarOpen(!leftSidebarOpen)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-4 h-12 bg-card border border-l-0 rounded-r-md flex items-center justify-center hover:bg-muted transition-colors opacity-0 hover:opacity-100 group"
        >
          {leftSidebarOpen ? <ChevronLeft className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3 rotate-180" />}
        </button>

        {/* Editor Area */}
        <div className="flex-1 flex min-w-0">
          <div className={cn(
            "flex flex-col min-w-0 transition-all duration-300 ease-in-out",
            viewMode === 'code' ? 'w-full' : viewMode === 'preview' ? 'w-0 hidden' : 'w-1/2 border-r'
          )}>
            <div className="h-10 border-b bg-muted/30 flex items-center px-4 shrink-0 overflow-x-auto no-scrollbar">
              <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
                {activeFilePath || 'No file selected'}
              </span>
            </div>
            {activeFile ? (
              <CodeEditor 
                file={activeFile} 
                onChange={(c) => handleUpdateContent(activeFile.path, c)} 
              />
            ) : (
              <div className="flex-1 flex items-center justify-center bg-card text-muted-foreground">
                Select a file to start editing
              </div>
            )}
          </div>

          {/* Preview Panel */}
          <div className={cn(
            "bg-muted/30 flex flex-col min-w-0 transition-all duration-300 ease-in-out",
            viewMode === 'preview' ? 'w-full' : viewMode === 'code' ? 'w-0 hidden' : 'w-1/2'
          )}>
            <PreviewPanel files={files} />
          </div>
        </div>

        {/* Right Sidebar - AI Assistant */}
        <ChatSidebar 
          onAddComponent={handleAddComponent} 
          isOpen={rightSidebarOpen}
          setIsOpen={setRightSidebarOpen}
        />
      </div>
    </div>
  );
}