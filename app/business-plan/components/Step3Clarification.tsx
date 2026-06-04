'use client';

import { Loader2, Edit2 } from 'lucide-react';
import { WizardData } from '../types';

type Step3ClarificationProps = {
  isLoading: boolean;
  clarification: WizardData['clarification'];
  editingBlock: string | null;
  onSetEditingBlock: (block: string | null) => void;
  onUpdateClarification: (key: 'problem' | 'target' | 'solution' | 'offer', value: string) => void;
};

export default function Step3Clarification({
  isLoading,
  clarification,
  editingBlock,
  onSetEditingBlock,
  onUpdateClarification,
}: Step3ClarificationProps) {
  const keys: ('problem' | 'target' | 'solution' | 'offer')[] = ['problem', 'target', 'solution', 'offer'];
  const labels = {
    problem: 'Le Problème',
    target: 'La Cible',
    solution: 'La Solution',
    offer: "L'Offre",
  };

  return (
        <div>
      <h2 className="text-3xl font-medium text-text-primary mb-2 text-center font-sans">
        La Clarification
      </h2>
      <p className="text-sm text-text-secondary mb-8 text-center">
        Votre pitch brut métamorphosé en 4 piliers stratégiques. Cliquez pour modifier.
      </p>

      {isLoading || !clarification ? (
        <div className="space-y-6">
          <div className="flex flex-col items-center justify-center mb-6">
            <Loader2 className="w-6 h-6 animate-spin text-primary-orange mb-2" />
            <p className="text-xs text-text-secondary animate-pulse uppercase tracking-wider font-semibold">
              Clarification du pitch par l'IA en cours...
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-8 text-left">
            {keys.map((key) => (
              <div
                key={key}
                className="bg-white/5 border border-white/10 rounded-3xl p-5 relative min-h-[140px] flex flex-col justify-between overflow-hidden"
              >
                {/* Shimmering background effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -translate-x-full animate-shimmer" />
                
                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    {/* Pulsing Tag */}
                    <div className="h-3.5 w-24 bg-primary-orange/20 rounded-md animate-pulse" />
                    <div className="h-4 w-4 bg-white/5 rounded-md" />
                  </div>
                  
                  {/* Text lines skeletons */}
                  <div className="space-y-2">
                    <div className="h-3 w-5/6 bg-white/10 rounded-md animate-pulse" />
                    <div className="h-3 w-full bg-white/10 rounded-md animate-pulse [animation-delay:0.15s]" />
                    <div className="h-3 w-4/6 bg-white/10 rounded-md animate-pulse [animation-delay:0.3s]" />
                  </div>
                </div>
                
                <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 relative z-10">
                  <div className="h-2 w-16 bg-white/5 rounded-md animate-pulse" />
                  <div className="h-2 w-2 bg-primary-orange/40 rounded-full animate-ping" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-8 text-left">
          {keys.map((key) => {
            const value = clarification[key] || '';
            const isEditing = editingBlock === key;

            return (
              <div
                key={key}
                className="bg-white/5 border border-white/10 rounded-3xl p-5 relative group transition-all hover:border-white/20"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-semibold text-primary-orange tracking-wider uppercase">
                    {labels[key]}
                  </h3>
                  {!isEditing ? (
                    <button
                      type="button"
                      onClick={() => onSetEditingBlock(key)}
                      className="text-text-secondary hover:text-white transition-colors p-1 cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSetEditingBlock(null)}
                      className="text-primary-orange hover:text-white transition-colors text-xs font-medium cursor-pointer"
                    >
                      Sauvegarder
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <textarea
                    value={value}
                    onChange={(e) => onUpdateClarification(key, e.target.value)}
                    className="w-full min-h-[100px] bg-black/80 text-white border border-white/15 rounded-2xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-white/20 resize-none"
                    autoFocus
                    onBlur={() => onSetEditingBlock(null)}
                  />
                ) : (
                  <p className="text-text-secondary text-sm leading-relaxed whitespace-pre-wrap">
                    {value}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
