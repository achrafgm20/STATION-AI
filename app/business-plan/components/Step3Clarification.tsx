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
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary-orange mb-4" />
          <p className="text-text-secondary">Clarification du pitch par l'IA...</p>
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
