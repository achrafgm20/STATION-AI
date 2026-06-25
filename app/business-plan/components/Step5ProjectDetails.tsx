'use client';

import { useState, useEffect } from 'react';
import { WizardData } from '../types';
import { 
  DollarSign, TrendingUp, Clock, Megaphone, Users, Briefcase, Sparkles
} from 'lucide-react';

// Custom SVG Brand Icons
const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TiktokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const WhatsappIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

type Step5ProjectDetailsProps = {
  strategy: WizardData['strategy'];
  onUpdateFinancialPlan: (fields: Partial<NonNullable<WizardData['strategy']>['financialPlan']>) => void;
  onUpdateMarketingStrategy: (fields: Partial<NonNullable<WizardData['strategy']>['marketingStrategy']>) => void;
};

export default function Step5ProjectDetails({
  strategy,
  onUpdateFinancialPlan,
  onUpdateMarketingStrategy,
}: Step5ProjectDetailsProps) {
  if (!strategy) return null;

  const [selectionMode, setSelectionMode] = useState<'cards' | 'slider'>('cards');

  const financial = strategy.financialPlan || {
    startupCapital: '50 000 MAD',
    expenses: ['Achat initial', 'Frais marketing', 'Développement'],
    revenueGoal: '150 000 MAD / an',
    breakEven: '6 mois',
  };

  const marketing = strategy.marketingStrategy || {
    channels: ['Réseaux sociaux', 'Partenariats locaux', 'Bouche-à-oreille'],
    launchPlan: 'Lancement d\'une version bêta locale pour tester l\'intérêt avant expansion.',
    targetClientDescription: 'Résidents locaux cherchant un gain de temps et un service de confiance.',
  };

  const [selectedSocials, setSelectedSocials] = useState<string[]>([]);

  useEffect(() => {
    const socialsList = ['Facebook', 'Instagram', 'LinkedIn', 'TikTok', 'WhatsApp', 'YouTube'];
    const found: string[] = [];
    marketing.channels.forEach(ch => {
      socialsList.forEach(s => {
        if (ch.toLowerCase().includes(s.toLowerCase())) {
          found.push(s);
        }
      });
    });
    setSelectedSocials(Array.from(new Set(found)));
  }, [marketing.channels]);

  const socialPlatforms = [
    { name: 'Facebook', icon: FacebookIcon, color: '#1877F2' },
    { name: 'Instagram', icon: InstagramIcon, color: '#E4405F' },
    { name: 'LinkedIn', icon: LinkedinIcon, color: '#0077B5' },
    { name: 'TikTok', icon: TiktokIcon, color: '#00f2fe' },
    { name: 'WhatsApp', icon: WhatsappIcon, color: '#25D366' },
    { name: 'YouTube', icon: YoutubeIcon, color: '#FF0000' }
  ];

  const handleToggleSocial = (platformName: string) => {
    let nextSocials = [...selectedSocials];
    if (nextSocials.includes(platformName)) {
      nextSocials = nextSocials.filter(s => s !== platformName);
    } else {
      nextSocials.push(platformName);
    }
    setSelectedSocials(nextSocials);

    const updatedChannels = [...marketing.channels];
    if (nextSocials.length > 0) {
      updatedChannels[0] = `Réseaux sociaux (${nextSocials.join(', ')})`;
    } else {
      updatedChannels[0] = 'Réseaux sociaux';
    }
    onUpdateMarketingStrategy({ channels: updatedChannels });
  };

  const parseMADValue = (val: string): number => {
    const num = parseInt(val.replace(/[^0-9]/g, ''), 10);
    return isNaN(num) ? 50000 : num;
  };

  const getFallbackOptions = () => {
    const baseCapital = parseMADValue(financial.startupCapital);
    const baseRevenue = parseMADValue(financial.revenueGoal);
    const baseBreakEvenNum = parseInt(financial.breakEven.replace(/[^0-9]/g, ''), 10);
    const baseBreakEven = isNaN(baseBreakEvenNum) ? 6 : baseBreakEvenNum;

    return [
      {
        name: "Budget Minimal",
        startupCapital: `${Math.round(baseCapital * 0.4 / 5000) * 5000 || 20000} MAD`,
        expenses: [
          financial.expenses[0] ? `${financial.expenses[0]} (Essentiel)` : "Équipements de base",
          "Publicité organique (sans budget)",
          "Stock de départ réduit"
        ],
        revenueGoal: `${Math.round(baseRevenue * 0.5 / 10000) * 10000 || 80000} MAD / an`,
        breakEven: `${Math.max(2, Math.round(baseBreakEven * 0.6))} mois`
      },
      {
        name: "Budget Recommandé",
        startupCapital: financial.startupCapital,
        expenses: financial.expenses,
        revenueGoal: financial.revenueGoal,
        breakEven: financial.breakEven
      },
      {
        name: "Budget Ambitieux",
        startupCapital: `${Math.round(baseCapital * 2.5 / 10000) * 10000 || 150000} MAD`,
        expenses: [
          financial.expenses[0] ? `${financial.expenses[0]} (Premium)` : "Équipements professionnels",
          "Campagne marketing d'envergure",
          "Bureaux/locaux et recrutement"
        ],
        revenueGoal: `${Math.round(baseRevenue * 2.2 / 50000) * 50000 || 350000} MAD / an`,
        breakEven: `${Math.round(baseBreakEven * 1.5)} mois`
      }
    ];
  };

  const options = (strategy.financialOptions && strategy.financialOptions.length === 3)
    ? strategy.financialOptions
    : getFallbackOptions();

  const isOptionActive = (opt: typeof options[number]) => {
    return (
      financial.startupCapital.trim() === opt.startupCapital.trim() &&
      financial.revenueGoal.trim() === opt.revenueGoal.trim() &&
      financial.breakEven.trim() === opt.breakEven.trim()
    );
  };

  const handleSelectOption = (opt: typeof options[number]) => {
    onUpdateFinancialPlan({
      startupCapital: opt.startupCapital,
      expenses: [...opt.expenses],
      revenueGoal: opt.revenueGoal,
      breakEven: opt.breakEven
    });
  };

  const minCap = parseMADValue(options[0].startupCapital);
  const recCap = parseMADValue(options[1].startupCapital);
  const maxCap = parseMADValue(options[2].startupCapital);

  const minRev = parseMADValue(options[0].revenueGoal);
  const recRev = parseMADValue(options[1].revenueGoal);
  const maxRev = parseMADValue(options[2].revenueGoal);

  const parseMonths = (val: string) => {
    const num = parseInt(val.replace(/[^0-9]/g, ''), 10);
    return isNaN(num) ? 6 : num;
  };

  const minBE = parseMonths(options[0].breakEven);
  const recBE = parseMonths(options[1].breakEven);
  const maxBE = parseMonths(options[2].breakEven);

  const handleSliderChange = (capVal: number) => {
    let revenueVal = recRev;
    let breakEvenVal = recBE;
    let selectedExpenses = options[1].expenses;

    if (capVal <= minCap) {
      revenueVal = minRev;
      breakEvenVal = minBE;
      selectedExpenses = options[0].expenses;
    } else if (capVal >= maxCap) {
      revenueVal = maxRev;
      breakEvenVal = maxBE;
      selectedExpenses = options[2].expenses;
    } else if (capVal < recCap) {
      const t = (capVal - minCap) / (recCap - minCap);
      revenueVal = minRev + t * (recRev - minRev);
      breakEvenVal = minBE + t * (recBE - minBE);
      selectedExpenses = t < 0.5 ? options[0].expenses : options[1].expenses;
    } else {
      const t = (capVal - recCap) / (maxCap - recCap);
      revenueVal = recRev + t * (maxRev - recRev);
      breakEvenVal = recBE + t * (maxBE - recBE);
      selectedExpenses = t < 0.5 ? options[1].expenses : options[2].expenses;
    }

    onUpdateFinancialPlan({
      startupCapital: `${capVal.toLocaleString('fr-FR').replace(/\s/g, ' ')} MAD`,
      expenses: [...selectedExpenses],
      revenueGoal: `${Math.round(revenueVal / 5000) * 5000} MAD / an`,
      breakEven: `${Math.round(breakEvenVal)} mois`
    });
  };

  const handleExpenseChange = (index: number, val: string) => {
    const updatedExpenses = [...financial.expenses];
    updatedExpenses[index] = val;
    onUpdateFinancialPlan({ expenses: updatedExpenses });
  };

  const handleChannelChange = (index: number, val: string) => {
    const updatedChannels = [...marketing.channels];
    updatedChannels[index] = val;
    onUpdateMarketingStrategy({ channels: updatedChannels });
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Premium Header HUD */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary-orange/30 bg-primary-orange/5 text-primary-orange text-xs font-semibold uppercase tracking-wider animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Fiche Prévisionnelle & Plan Stratégique</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
          Détails du Projet
        </h2>
        <p className="text-sm text-text-secondary max-w-xl mx-auto leading-relaxed">
          Affinez et personnalisez les prévisions financières et la stratégie d'acquisition client recommandées par notre IA.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 text-left max-w-3xl mx-auto">
        
        {/* CARD 1: FINANCIAL PLAN (Orange Accent) */}
        <div className="group relative bg-zinc-950/40 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl transition-all duration-500 hover:border-primary-orange/30">
          {/* Accent glow on hover */}
          <div className="absolute -top-12 -left-12 w-36 h-36 bg-primary-orange/5 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            {/* Header */}
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2.5 font-sans">
                <span className="p-2 rounded-xl bg-primary-orange/10 border border-primary-orange/20 text-primary-orange">
                  <DollarSign className="w-5 h-5" />
                </span>
                <span>Plan Financier</span>
              </h3>
              <div className="h-[1px] bg-gradient-to-r from-primary-orange/30 via-white/5 to-transparent mt-4" />
            </div>

            <div className="space-y-5">
              {/* Selection Mode Toggle */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  Mode de Sélection du Budget
                </label>
                <div className="flex p-1 rounded-xl bg-white/5 border border-white/10 gap-1">
                  <button
                    type="button"
                    onClick={() => setSelectionMode('cards')}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
                      selectionMode === 'cards'
                        ? 'bg-primary-orange text-white shadow-md shadow-primary-orange/20'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Suggestions IA
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectionMode('slider')}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
                       selectionMode === 'slider'
                        ? 'bg-primary-orange text-white shadow-md shadow-primary-orange/20'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Curseur de Capital
                  </button>
                </div>
              </div>

              {/* Interactive Budget Option Selection Cards */}
              {selectionMode === 'cards' && (
                <div className="space-y-2.5 animate-fadeIn">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                    Suggestions de Budget (Sélectionnez pour remplir)
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {options.map((opt) => {
                      const active = isOptionActive(opt);
                      return (
                        <button
                          key={opt.name}
                          type="button"
                          onClick={() => handleSelectOption(opt)}
                          className={`relative flex flex-col items-stretch justify-between p-3 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                            active
                              ? 'border-primary-orange bg-primary-orange/10 shadow-[0_0_15px_rgba(255,121,0,0.15)] text-white'
                              : 'border-white/10 bg-white/[0.02] text-gray-400 hover:border-white/20 hover:bg-white/[0.04]'
                          }`}
                        >
                          {active && (
                            <span className="absolute -top-1 -right-1 flex h-4 w-4">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-orange opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-4 w-4 bg-primary-orange items-center justify-center text-[10px] text-white font-bold">✓</span>
                            </span>
                          )}
                          
                          <div className="space-y-0.5">
                            <span className={`text-[9px] font-extrabold uppercase tracking-wider block ${active ? 'text-primary-orange' : 'text-gray-400'}`}>
                              {opt.name.replace("Budget ", "")}
                            </span>
                            <span className="text-xs font-black text-white block">
                              {opt.startupCapital}
                            </span>
                          </div>

                          <div className="mt-2 pt-1 border-t border-white/5 text-[9px] text-gray-500 leading-tight">
                            <div className="truncate text-gray-400">C.A. : {opt.revenueGoal.split('/')[0].trim()}</div>
                            <div className="text-gray-400">Rentab. : {opt.breakEven}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Interactive Budget Option Selection Slider */}
              {selectionMode === 'slider' && (
                <div className="space-y-4 p-4 rounded-2xl border border-white/5 bg-white/[0.01] animate-fadeIn">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                      Ajuster le Capital de Départ
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-primary-orange/10 border border-primary-orange/20 text-xs font-black text-primary-orange">
                      {financial.startupCapital}
                    </span>
                  </div>

                  <input
                    type="range"
                    min={minCap}
                    max={maxCap}
                    step={minCap < 10000 ? 1000 : 5000}
                    value={parseMADValue(financial.startupCapital)}
                    onChange={(e) => handleSliderChange(Number(e.target.value))}
                    className="w-full cursor-pointer bg-white/10 h-2 rounded-lg appearance-none"
                    style={{ accentColor: '#FF7900' }}
                  />

                  <div className="flex justify-between text-[9px] font-bold text-gray-500">
                    <span>Min: {options[0].startupCapital}</span>
                    <span>Recommandé: {options[1].startupCapital}</span>
                    <span>Max: {options[2].startupCapital}</span>
                  </div>
                </div>
              )}

              {/* Startup Capital */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
                  Capital de départ estimé (Morocco)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-primary-orange/70">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    id="startup-capital-input"
                    value={financial.startupCapital}
                    onChange={(e) => onUpdateFinancialPlan({ startupCapital: e.target.value })}
                    placeholder="Ex : 60 000 MAD"
                    className="w-full h-12 pl-10 pr-4 rounded-xl border border-white/10 bg-white/5 text-white text-sm focus:outline-none focus:border-primary-orange/60 focus:ring-1 focus:ring-primary-orange/60 focus:shadow-[0_0_15px_rgba(255,121,0,0.08)] transition-all duration-300 font-medium"
                  />
                </div>
              </div>

              {/* Expenses List */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
                  Postes de dépenses initiaux clés
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {financial.expenses.map((expense, idx) => (
                    <div key={`expense-${idx}`} className="relative flex items-center">
                      <div className="absolute left-4 w-2 h-2 rounded-full bg-primary-orange/60 pointer-events-none" />
                      <input
                        type="text"
                        id={`expense-input-${idx}`}
                        value={expense}
                        onChange={(e) => handleExpenseChange(idx, e.target.value)}
                        placeholder={`Dépense ${idx + 1}`}
                        className="w-full h-11 pl-9 pr-4 rounded-xl border border-white/5 bg-white/[0.02] text-xs text-gray-200 focus:outline-none focus:border-primary-orange/60 focus:ring-1 focus:ring-primary-orange/60 transition-all duration-300 hover:bg-white/[0.04]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Revenue Goal & Break Even */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
                    Objectif C.A. Annuel
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-primary-orange/70">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      id="revenue-goal-input"
                      value={financial.revenueGoal}
                      onChange={(e) => onUpdateFinancialPlan({ revenueGoal: e.target.value })}
                      placeholder="Ex : 180 000 MAD"
                      className="w-full h-12 pl-10 pr-4 rounded-xl border border-white/10 bg-white/5 text-white text-sm focus:outline-none focus:border-primary-orange/60 focus:ring-1 focus:ring-primary-orange/60 focus:shadow-[0_0_15px_rgba(255,121,0,0.08)] transition-all duration-300 font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
                    Délai de rentabilité
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-primary-orange/70">
                      <Clock className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      id="break-even-input"
                      value={financial.breakEven}
                      onChange={(e) => onUpdateFinancialPlan({ breakEven: e.target.value })}
                      placeholder="Ex : 6 mois"
                      className="w-full h-12 pl-10 pr-4 rounded-xl border border-white/10 bg-white/5 text-white text-sm focus:outline-none focus:border-primary-orange/60 focus:ring-1 focus:ring-primary-orange/60 focus:shadow-[0_0_15px_rgba(255,121,0,0.08)] transition-all duration-300 font-medium"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CARD 2: MARKETING & ACQUISITION (Orange Accent) */}
        <div className="group relative bg-zinc-950/40 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl transition-all duration-500 hover:border-primary-orange/30">
          {/* Accent glow on hover */}
          <div className="absolute -top-12 -right-12 w-36 h-36 bg-primary-orange/5 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            {/* Header */}
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2.5 font-sans">
                <span className="p-2 rounded-xl bg-primary-orange/10 border border-primary-orange/20 text-primary-orange">
                  <Megaphone className="w-5 h-5" />
                </span>
                <span>Stratégie d'Acquisition</span>
              </h3>
              <div className="h-[1px] bg-gradient-to-r from-primary-orange/30 via-white/5 to-transparent mt-4" />
            </div>

            <div className="space-y-5">
              {/* Channels List */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
                  Canaux d'acquisition principaux
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {marketing.channels.map((channel, idx) => (
                    <div key={`channel-${idx}`} className="relative flex items-center">
                      <div className="absolute left-4 w-2 h-2 rounded-full bg-primary-orange/60 pointer-events-none" />
                      <input
                        type="text"
                        id={`channel-input-${idx}`}
                        value={channel}
                        onChange={(e) => handleChannelChange(idx, e.target.value)}
                        placeholder={`Canal ${idx + 1}`}
                        className="w-full h-11 pl-9 pr-4 rounded-xl border border-white/5 bg-white/[0.02] text-xs text-gray-200 focus:outline-none focus:border-primary-orange/60 focus:ring-1 focus:ring-primary-orange/60 transition-all duration-300 hover:bg-white/[0.04]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Platforms Selector (rendered if first channel is Réseaux sociaux) */}
              {(marketing.channels[0]?.toLowerCase().includes('réseau') || 
                marketing.channels[0]?.toLowerCase().includes('social') || 
                selectedSocials.length > 0) && (
                <div className="space-y-3 p-4 rounded-2xl border border-white/5 bg-white/[0.01] animate-fadeIn">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                    Sélection des Réseaux Sociaux & Applications
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                    {socialPlatforms.map((platform) => {
                      const selected = selectedSocials.includes(platform.name);
                      const IconComponent = platform.icon;
                      return (
                        <button
                          key={platform.name}
                          type="button"
                          onClick={() => handleToggleSocial(platform.name)}
                          className={`relative flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all duration-300 cursor-pointer ${
                            selected
                              ? 'bg-primary-orange/10 text-white'
                              : 'border-white/10 bg-white/[0.02] text-gray-400 hover:border-white/20 hover:bg-white/[0.04]'
                          }`}
                          style={{
                            borderColor: selected ? platform.color : 'rgba(255,255,255,0.1)',
                            boxShadow: selected ? `0 0 10px ${platform.color}15` : 'none'
                          }}
                        >
                          <div style={{ color: selected ? platform.color : 'inherit' }}>
                            <IconComponent className="w-5 h-5 mb-1.5" />
                          </div>
                          <span className="text-[10px] font-bold">{platform.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Launch Plan */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-primary-orange" />
                  <span>Plan de lancement</span>
                </label>
                <textarea
                  id="launch-plan-textarea"
                  value={marketing.launchPlan}
                  onChange={(e) => onUpdateMarketingStrategy({ launchPlan: e.target.value })}
                  placeholder="Décrivez comment vous allez lancer votre projet..."
                  rows={3}
                  className="w-full p-4 rounded-xl border border-white/10 bg-white/5 text-white text-xs focus:outline-none focus:border-primary-orange/60 focus:ring-1 focus:ring-primary-orange/60 focus:shadow-[0_0_15px_rgba(255,121,0,0.06)] transition-all duration-300 resize-none leading-relaxed"
                />
              </div>

              {/* Ideal Customer Profile */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-primary-orange" />
                  <span>Profil du client idéal</span>
                </label>
                <textarea
                  id="target-client-textarea"
                  value={marketing.targetClientDescription}
                  onChange={(e) => onUpdateMarketingStrategy({ targetClientDescription: e.target.value })}
                  placeholder="Décrivez votre client type (besoins, comportements)..."
                  rows={2}
                  className="w-full p-4 rounded-xl border border-white/10 bg-white/5 text-white text-xs focus:outline-none focus:border-primary-orange/60 focus:ring-1 focus:ring-primary-orange/60 focus:shadow-[0_0_15px_rgba(255,121,0,0.06)] transition-all duration-300 resize-none leading-relaxed"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
