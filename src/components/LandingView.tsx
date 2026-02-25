"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Code2, Rocket, Layout, Download } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LandingViewProps {
  onGenerate: (desc: string) => void;
  isGenerating: boolean;
}

export function LandingView({ onGenerate, isGenerating }: LandingViewProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 max-w-5xl mx-auto space-y-12 animate-fade-in">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4" />
          <span>AI-Powered Next.js Generator</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-headline font-bold text-foreground tracking-tight">
          NextDraft <span className="text-primary">Studio</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Transform your ideas into production-ready Next.js prototypes in seconds. 
          Just describe what you want to build.
        </p>
      </header>

      <div className="w-full max-w-3xl space-y-6">
        <form onSubmit={handleSubmit} className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl blur opacity-75 group-focus-within:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-card border rounded-xl p-2 shadow-xl">
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Create a modern e-commerce dashboard with analytics charts and a product management table..."
              className="min-h-[160px] border-none focus-visible:ring-0 text-lg resize-none p-4"
              disabled={isGenerating}
            />
            <div className="flex items-center justify-between p-2 border-t mt-2">
              <span className="text-xs text-muted-foreground ml-2">
                Press Cmd+Enter to generate
              </span>
              <Button 
                type="submit" 
                disabled={!prompt.trim() || isGenerating}
                className="gap-2 px-8 h-12 text-md font-semibold"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Generating Blueprint...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Prototype This App
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          <FeatureCard 
            icon={<Code2 className="w-5 h-5" />} 
            title="Real-time IDE" 
            description="Edit your generated files with live syntax highlighting and instant updates."
          />
          <FeatureCard 
            icon={<Layout className="w-5 h-5" />} 
            title="Visual Preview" 
            description="See your application come to life as you type with our integrated preview panel."
          />
          <FeatureCard 
            icon={<Download className="w-5 h-5" />} 
            title="Export Ready" 
            description="Download your complete project as a ZIP to continue development locally."
          />
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-card border p-6 rounded-xl space-y-3 hover:border-primary/50 transition-colors group">
      <div className="w-10 h-10 rounded-lg bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}