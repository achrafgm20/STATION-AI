'use client';

import { Loader2, RefreshCw } from 'lucide-react';

type Step5UniquePointsProps = {
  uniquePoints: string[];
  onAddUniquePoint: (point: string) => void;
  onRemoveUniquePoint: (point: string) => void;
  aiSuggestions: string[];
  onFetchSuggestions: () => Promise<void>;
  isLoading: boolean;
};

export default function Step5UniquePoints({
  uniquePoints,
  onAddUniquePoint,
  onRemoveUniquePoint,
  aiSuggestions,
  onFetchSuggestions,
  isLoading,
}: Step5UniquePointsProps) {
  return (
    <div>
      <h2 className="text-3xl font-medium text-text-primary mb-8 text-center font-sans">
        Qu'est-ce qui rend votre projet unique ?
      </h2>
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Ex : ingrédients naturels, ambiance chaleureuse, etc."
          className="w-full h-14 px-6 rounded-full border border-white/10 bg-white/5 text-white text-base shadow-sm focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 placeholder-white/20 transition-all duration-300"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.currentTarget.value.trim()) {
              onAddUniquePoint(e.currentTarget.value.trim());
              e.currentTarget.value = '';
            }
          }}
        />
      </div>

      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-text-secondary font-medium">Suggestions</span>
        <button
          type="button"
          onClick={onFetchSuggestions}
          className="text-sm flex items-center gap-1 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-md text-text-secondary transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} /> Plus
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        {/* Selected Points */}
        {uniquePoints.map((point, i) => (
          <button
            key={`selected-${i}`}
            type="button"
            onClick={() => onRemoveUniquePoint(point)}
            className="px-4 py-2 rounded-md border border-primary-orange bg-primary-orange/5 text-primary-orange text-sm font-medium transition-all hover:bg-primary-orange/10 cursor-pointer shadow-[0_0_8px_rgba(255,121,0,0.1)]"
          >
            {point} ×
          </button>
        ))}

        {/* Suggestions */}
        {isLoading ? (
          <>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={`sug-skeleton-${i}`}
                className="h-9 w-28 bg-white/5 border border-white/10 rounded-md animate-pulse relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -translate-x-full animate-shimmer" />
              </div>
            ))}
          </>
        ) : (
          aiSuggestions
            .filter((s) => !uniquePoints.includes(s))
            .map((suggestion, i) => (
              <button
                key={`sug-${i}`}
                type="button"
                onClick={() => onAddUniquePoint(suggestion)}
                className="px-4 py-2 rounded-md border border-white/10 text-text-secondary text-sm hover:border-white/20 hover:bg-white/5 transition-all cursor-pointer"
              >
                {suggestion}
              </button>
            ))
        )}
      </div>
    </div>
  );
}
