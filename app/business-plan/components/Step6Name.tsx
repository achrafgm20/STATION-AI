'use client';

import { Loader2, RefreshCw } from 'lucide-react';

type Step6NameProps = {
  name: string;
  onChangeName: (value: string) => void;
  aiSuggestions: string[];
  onFetchSuggestions: () => Promise<void>;
  isLoading: boolean;
};

export default function Step6Name({
  name,
  onChangeName,
  aiSuggestions,
  onFetchSuggestions,
  isLoading,
}: Step6NameProps) {
  return (
    <div>
      <h2 className="text-3xl font-medium text-text-primary mb-8 text-center font-sans">
        Quel est le nom de votre entreprise ?
      </h2>
      <div className="relative mb-6 text-center">
        <input
          type="text"
          value={name}
          onChange={(e) => onChangeName(e.target.value)}
          placeholder="Entrez le nom de l'entreprise"
          className="w-full max-w-md h-14 px-6 rounded-full border border-white/10 bg-white/5 text-white text-lg shadow-sm focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 text-center placeholder-white/20 transition-all duration-300"
        />
      </div>

      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-text-secondary font-medium">Idées</span>
        <button
          type="button"
          onClick={onFetchSuggestions}
          className="text-sm flex items-center gap-1 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-md text-text-secondary transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} /> Plus
        </button>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        {isLoading ? (
          <>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={`name-skeleton-${i}`}
                className="h-9 w-24 bg-white/5 border border-white/10 rounded-md animate-pulse relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -translate-x-full animate-shimmer" />
              </div>
            ))}
          </>
        ) : (
          aiSuggestions.map((suggestion, i) => (
            <button
              key={`name-${i}`}
              type="button"
              onClick={() => onChangeName(suggestion)}
              className={`px-4 py-2 rounded-md border text-sm transition-all cursor-pointer ${
                name === suggestion
                  ? 'border-primary-orange bg-primary-orange/5 text-primary-orange font-medium shadow-[0_0_12px_rgba(255,121,0,0.1)]'
                  : 'border-white/10 text-text-secondary hover:border-white/20 hover:bg-white/5'
              }`}
            >
              {suggestion}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
