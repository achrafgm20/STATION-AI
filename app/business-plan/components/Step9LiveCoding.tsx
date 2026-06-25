'use client';

import { Loader2, Sparkles } from 'lucide-react';
import React from 'react';

type Step9LiveCodingProps = {
  landingPageCode?: string;
  onGenerateProduct: () => Promise<void>;
  name: string;
  isLoading: boolean;
  isTypingCode: boolean;
  visibleCodeLength: number;
  codeEndRef: React.RefObject<HTMLPreElement | null>;
};

export default function Step9LiveCoding({
  landingPageCode,
  onGenerateProduct,
  name,
  isLoading,
  isTypingCode,
  visibleCodeLength,
  codeEndRef,
}: Step9LiveCodingProps) {
  const urlSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const visibleCode = landingPageCode ? landingPageCode.slice(0, visibleCodeLength) : '';
  const linesCount = visibleCode.split('\n').length;

  return (
    <div className="w-full">
      <h2 className="text-3xl font-medium text-text-primary mb-2 text-center font-sans">
        La Claque Technique
      </h2>
      <p className="text-sm text-text-secondary mb-8 text-center">
        Regardez l'IA générer le code source de votre site vitrine et le compiler sous vos yeux.
      </p>

      {isLoading && !landingPageCode ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8 text-left animate-pulse">
          {/* Code Editor Panel Skeleton */}
          <div className="flex flex-col bg-zinc-950 border border-white/10 rounded-2xl overflow-hidden h-[450px] relative">
            {/* Shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full animate-shimmer" />
            {/* VS Code title bar */}
            <div className="bg-zinc-900 px-4 py-3 flex items-center justify-between border-b border-white/5 relative z-10">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-white/10" />
                <div className="w-3 h-3 rounded-full bg-white/10" />
                <div className="w-3 h-3 rounded-full bg-white/10" />
              </div>
              <div className="h-3 w-16 bg-white/10 rounded-md" />
              <div className="w-12" />
            </div>
            {/* Code Editor Area */}
            <div className="flex-grow flex overflow-hidden relative z-10">
              {/* Line numbers */}
              <div className="bg-zinc-950 border-r border-white/5 py-4 px-3 text-right text-xs font-mono text-white/5 select-none hidden sm:block">
                {Array.from({ length: 15 }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              {/* Preformatted text skeleton */}
              <div className="flex-1 p-6 space-y-3.5">
                <div className="h-3 w-1/3 bg-amber-500/10 rounded-md" />
                <div className="h-3 w-2/3 bg-amber-500/10 rounded-md" />
                <div className="h-3 w-1/2 bg-amber-500/10 rounded-md" />
                <div className="h-3 w-3/4 bg-amber-500/10 rounded-md" />
                <div className="h-3 w-5/6 bg-amber-500/10 rounded-md" />
                <div className="h-3 w-1/3 bg-amber-500/10 rounded-md" />
                <div className="h-3 w-1/2 bg-amber-500/10 rounded-md" />
                <div className="h-3 w-4/6 bg-amber-500/10 rounded-md" />
                <div className="h-3 w-2/3 bg-amber-500/10 rounded-md" />
              </div>
            </div>
          </div>

          {/* Live Preview Panel Skeleton */}
          <div className="flex flex-col bg-zinc-950 border border-white/10 rounded-2xl overflow-hidden h-[450px] relative">
            {/* Shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full animate-shimmer" />
            {/* Browser Mockup Header */}
            <div className="bg-zinc-900/80 px-4 py-2.5 flex items-center gap-3 border-b border-white/5 relative z-10">
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              </div>
              {/* URL Bar */}
              <div className="flex-1 bg-zinc-950 border border-white/5 rounded-lg px-3 py-1 flex items-center">
                <div className="h-2.5 w-40 bg-white/10 rounded-md" />
              </div>
            </div>
            {/* Live Render Area Skeleton */}
            <div className="flex-grow p-6 flex flex-col justify-between relative z-10">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="h-4 w-16 bg-white/10 rounded-md" />
                  <div className="h-7 w-20 bg-white/10 rounded-md" />
                </div>
                <div className="h-6 w-3/4 bg-white/10 rounded-md mt-6" />
                <div className="h-3 w-5/6 bg-white/15 rounded-md" />
                <div className="h-3 w-1/2 bg-white/15 rounded-md" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="h-16 bg-white/5 rounded-xl" />
                <div className="h-16 bg-white/5 rounded-xl" />
                <div className="h-16 bg-white/5 rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      ) : !landingPageCode ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white/5 border border-white/5 rounded-3xl p-8 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/80 mb-6 animate-pulse">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">
            Votre site vitrine est prêt à être codé
          </h3>
          <p className="text-sm text-text-secondary mb-8 text-center max-w-md">
            L'IA va concevoir une landing page complète et responsive basée sur votre business plan.
          </p>
          <button
            type="button"
            onClick={onGenerateProduct}
            className="bg-white text-black hover:bg-white/90 text-sm font-semibold px-8 py-3.5 rounded-md transition cursor-pointer shadow-md flex items-center gap-2"
          >
            {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
            Générer le produit
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8 text-left">
          {/* Code Editor Panel */}
          <div className="flex flex-col bg-zinc-950 border border-white/10 rounded-2xl overflow-hidden h-[450px]">
            {/* VS Code title bar */}
            <div className="bg-zinc-900 px-4 py-3 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
              </div>
              <div className="text-xs text-text-secondary font-mono">index.html</div>
              <div className="w-12" />
            </div>
            {/* Code Editor Area */}
            <div 
              ref={codeEndRef as any}
              className="flex-1 flex overflow-y-auto p-4 text-xs font-mono select-text bg-zinc-950"
            >
              {/* Line numbers */}
              <div className="border-r border-white/5 pr-3 mr-3 text-right text-white/20 select-none hidden sm:block">
                {Array.from({ length: Math.max(25, linesCount) }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              {/* Preformatted text */}
              <pre className="flex-1 text-amber-500/80 whitespace-pre-wrap text-left">
                <code>{visibleCode}</code>
              </pre>
            </div>
          </div>

          {/* Live Preview Panel */}
          <div className="flex flex-col bg-zinc-950 border border-white/10 rounded-2xl overflow-hidden h-[450px] text-white">
            {/* Browser Mockup Header */}
            <div className="bg-zinc-900/80 px-4 py-2.5 flex items-center gap-3 border-b border-white/5">
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              </div>
              {/* URL Bar */}
              <div className="flex-1 bg-zinc-950 border border-white/5 rounded-lg px-3 py-1 text-xs text-white/40 flex items-center gap-1">
                <span className="text-white/20">🔒</span>
                <span>https://{urlSlug}.station-entre.ma</span>
              </div>
              {isTypingCode && <Loader2 className="w-3.5 h-3.5 animate-spin text-white/40" />}
            </div>
            {/* Live Render Area */}
            <div className="flex-1 bg-zinc-950 overflow-hidden relative">
              <iframe
                srcDoc={landingPageCode.slice(0, visibleCodeLength)}
                className="w-full h-full border-none bg-zinc-950"
                title="Landing Page Live Preview"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
