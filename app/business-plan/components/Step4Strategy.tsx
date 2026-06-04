'use client';

import { Loader2 } from 'lucide-react';
import { WizardData } from '../types';
import Typewriter from './Typewriter';

type Step4StrategyProps = {
  isLoading: boolean;
  strategy: WizardData['strategy'];
  visibleBmcBoxes: number;
  location: string;
};

export default function Step4Strategy({
  isLoading,
  strategy,
  visibleBmcBoxes,
  location,
}: Step4StrategyProps) {
  return (
    <div>
      <h2 className="text-3xl font-medium text-text-primary mb-2 text-center font-sans">
        L'Architecture Stratégique
      </h2>
      <p className="text-sm text-text-secondary mb-8 text-center">
        Découvrez votre Business Model Canvas et votre étude de marché locale pour {location}.
      </p>

      {isLoading || !strategy ? (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary-orange mb-4" />
          <p className="text-text-secondary">Génération de la stratégie par l'IA...</p>
        </div>
      ) : (
        <div className="flex flex-col xl:flex-row gap-6 pb-8 text-left">
          {/* BMC Canvas Grid */}
          <div className="flex-1 bg-white/5 border border-white/5 rounded-3xl p-4">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2 font-sans">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-orange animate-pulse"></span>
              Business Model Canvas
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {/* Partenaires (row-span-2) */}
              <div className="md:col-span-1 border border-white/10 rounded-2xl p-3 bg-white/5 min-h-[150px] md:min-h-[320px] flex flex-col transition-all duration-300">
                <h4 className="text-xs font-bold text-primary-orange mb-2">Partenaires Clés</h4>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {visibleBmcBoxes >= 1 && <Typewriter text={strategy.bmc.partners} />}
                </p>
              </div>

              {/* Activités + Ressources (col-span-1 stacked) */}
              <div className="md:col-span-1 flex flex-col gap-3">
                <div className="border border-white/10 rounded-2xl p-3 bg-white/5 min-h-[150px] flex-1 flex flex-col">
                  <h4 className="text-xs font-bold text-primary-orange mb-2">Activités Clés</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {visibleBmcBoxes >= 2 && <Typewriter text={strategy.bmc.activities} />}
                  </p>
                </div>
                <div className="border border-white/10 rounded-2xl p-3 bg-white/5 min-h-[150px] flex-1 flex flex-col">
                  <h4 className="text-xs font-bold text-primary-orange mb-2">Ressources Clés</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {visibleBmcBoxes >= 3 && <Typewriter text={strategy.bmc.resources} />}
                  </p>
                </div>
              </div>

              {/* Proposition de Valeur (row-span-2) */}
              <div className="md:col-span-1 border border-white/10 rounded-2xl p-3 bg-white/5 min-h-[150px] md:min-h-[320px] flex flex-col">
                <h4 className="text-xs font-bold text-primary-orange mb-2">Propositions de Valeur</h4>
                <p className="text-xs text-text-secondary leading-relaxed font-semibold text-white">
                  {visibleBmcBoxes >= 4 && <Typewriter text={strategy.bmc.valueProp} />}
                </p>
              </div>

              {/* Relations + Canaux (col-span-1 stacked) */}
              <div className="md:col-span-1 flex flex-col gap-3">
                <div className="border border-white/10 rounded-2xl p-3 bg-white/5 min-h-[150px] flex-1 flex flex-col">
                  <h4 className="text-xs font-bold text-primary-orange mb-2">Relations Clients</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {visibleBmcBoxes >= 5 && <Typewriter text={strategy.bmc.relations} />}
                  </p>
                </div>
                <div className="border border-white/10 rounded-2xl p-3 bg-white/5 min-h-[150px] flex-1 flex flex-col">
                  <h4 className="text-xs font-bold text-primary-orange mb-2">Canaux</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {visibleBmcBoxes >= 6 && <Typewriter text={strategy.bmc.channels} />}
                  </p>
                </div>
              </div>

              {/* Segments Clients (row-span-2) */}
              <div className="md:col-span-1 border border-white/10 rounded-2xl p-3 bg-white/5 min-h-[150px] md:min-h-[320px] flex flex-col">
                <h4 className="text-xs font-bold text-primary-orange mb-2">Segments Clients</h4>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {visibleBmcBoxes >= 7 && <Typewriter text={strategy.bmc.segments} />}
                </p>
              </div>
            </div>

            {/* Cost & Revenues */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
              <div className="border border-white/10 rounded-2xl p-3 bg-white/5 min-h-[120px] flex flex-col">
                <h4 className="text-xs font-bold text-primary-orange mb-2">Structure de Coûts</h4>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {visibleBmcBoxes >= 8 && <Typewriter text={strategy.bmc.costs} />}
                </p>
              </div>
              <div className="border border-white/10 rounded-2xl p-3 bg-white/5 min-h-[120px] flex flex-col">
                <h4 className="text-xs font-bold text-primary-orange mb-2">Flux de Revenus</h4>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {visibleBmcBoxes >= 9 && <Typewriter text={strategy.bmc.revenues} />}
                </p>
              </div>
            </div>
          </div>

          {/* Location-specific Sidebar Card */}
          <div className="w-full xl:w-80 flex flex-col gap-4">
            <div className="bg-gradient-to-br from-primary-orange/5 to-transparent border border-primary-orange/15 rounded-3xl p-5 shadow-[0_4px_24px_rgba(255,121,0,0.03)]">
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2 font-sans">
                <span>📊</span> Étude {location}
              </h3>

              <div className="space-y-4 text-xs">
                <div>
                  <h4 className="font-semibold text-primary-orange mb-1 font-sans">Opportunités Locales</h4>
                  <p className="text-text-secondary leading-relaxed">{strategy.marketStudy.opportunities}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary-orange mb-1 font-sans">Concurrents Régionaux</h4>
                  <p className="text-text-secondary leading-relaxed">{strategy.marketStudy.competitors}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary-orange mb-1 font-sans">Chiffres-Clés</h4>
                  <p className="text-text-secondary leading-relaxed">{strategy.marketStudy.keyFigures}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary-orange mb-1 font-sans">Partenariats Possibles</h4>
                  <p className="text-text-secondary leading-relaxed">{strategy.marketStudy.partnerships}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
