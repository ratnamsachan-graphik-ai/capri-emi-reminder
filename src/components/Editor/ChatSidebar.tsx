"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { 
  Sparkles, 
  MessageSquare, 
  Plus, 
  X,
  ChevronRight,
  Zap,
  Bot
} from 'lucide-react';
import { scaffoldNextJsComponent } from '@/ai/flows/scaffold-next-js-component';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface ChatSidebarProps {
  onAddComponent: (code: string, name: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export function ChatSidebar({ onAddComponent, isOpen, setIsOpen }: ChatSidebarProps) {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleScaffold = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    try {
      const result = await scaffoldNextJsComponent({ description: prompt });
      
      // Heuristic for naming
      const suggestedName = prompt.split(' ').slice(0, 2).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('') || 'NewComponent';
      
      onAddComponent(result.generatedCode, suggestedName);
      setPrompt('');
      toast({
        title: "Component Created",
        description: `Successfully scaffolded ${suggestedName}.tsx`,
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Scaffolding Failed",
        description: "Failed to generate component. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <aside 
        className={cn(
          "fixed right-0 top-14 bottom-0 bg-card border-l transition-all duration-300 z-30 flex flex-col shadow-2xl",
          isOpen ? "w-[400px]" : "w-0 overflow-hidden border-none"
        )}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-accent" />
            <h2 className="font-semibold">AI Architect</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div className="bg-muted/50 p-4 rounded-xl border space-y-2">
            <p className="text-sm font-medium">What would you like to build?</p>
            <p className="text-xs text-muted-foreground">Describe a component or feature and I'll generate the Next.js code for you.</p>
          </div>

          <div className="space-y-4">
            <Textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Create a responsive navigation bar with a dropdown menu and a search input..."
              className="min-h-[120px] resize-none"
            />
            <Button 
              className="w-full gap-2 bg-accent hover:bg-accent/90 h-12"
              onClick={handleScaffold}
              disabled={!prompt.trim() || isGenerating}
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Architecting...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Component
                </>
              )}
            </Button>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Suggestions</h3>
            <div className="grid grid-cols-1 gap-2">
              <SuggestionButton onClick={() => setPrompt("Create a user profile card with social links and a follow button")} text="User Profile Card" />
              <SuggestionButton onClick={() => setPrompt("Create a multi-step form for user registration with validation")} text="Onboarding Form" />
              <SuggestionButton onClick={() => setPrompt("Create a dark mode toggle component with local storage persistence")} text="Theme Toggle" />
            </div>
          </div>
        </div>
      </aside>

      {/* Floating Toggle Button when closed */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 w-14 h-14 bg-accent text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 group"
        >
          <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          <div className="absolute right-full mr-4 bg-card border px-3 py-1.5 rounded-lg text-sm font-medium shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            AI Scaffolding
          </div>
        </button>
      )}
    </>
  );
}

function SuggestionButton({ text, onClick }: { text: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="text-left px-3 py-2 text-sm bg-muted/30 hover:bg-accent/5 hover:text-accent border rounded-lg transition-colors flex items-center justify-between group"
    >
      {text}
      <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
    </button>
  );
}