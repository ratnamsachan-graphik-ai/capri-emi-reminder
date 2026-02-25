"use client";

import React, { useState, useEffect } from 'react';
import { LandingView } from './LandingView';
import { PrototyperView } from './PrototyperView';
import { ProjectFile } from '@/lib/types';
import { generateNextJsAppBlueprint } from '@/ai/flows/generate-next-js-app-blueprint';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from './ui/toaster';

export function NextDraftStudio() {
  const [view, setView] = useState<'landing' | 'prototyping'>('landing');
  const [files, setFiles] = useState<ProjectFile[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async (description: string) => {
    setIsGenerating(true);
    try {
      const result = await generateNextJsAppBlueprint({ description });
      
      const projectFiles: ProjectFile[] = result.files.map(f => ({
        path: f.path,
        content: f.content,
        language: f.path.endsWith('.tsx') || f.path.endsWith('.ts') ? 'typescript' : 
                  f.path.endsWith('.css') ? 'css' : 
                  f.path.endsWith('.json') ? 'json' : 'javascript'
      }));
      
      setFiles(projectFiles);
      setView('prototyping');
      
      toast({
        title: "Success",
        description: "Your Next.js project blueprint is ready!",
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Failed to generate your app. Please try a different prompt.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full h-full min-h-screen">
      {view === 'landing' ? (
        <LandingView onGenerate={handleGenerate} isGenerating={isGenerating} />
      ) : (
        <PrototyperView initialFiles={files} />
      )}
      <Toaster />
    </div>
  );
}