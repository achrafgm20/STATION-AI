import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { WizardData } from '../types';

type PrintableReportProps = {
  data: WizardData;
  previewMode?: boolean;
};

export default function PrintableReport({ data, previewMode = false }: PrintableReportProps) {
  const [currentDate, setCurrentDate] = useState('');
  const [deployedQr, setDeployedQr] = useState('');

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('fr-FR'));
  }, []);

  useEffect(() => {
    if (data.deployedUrl) {
      QRCode.toDataURL(data.deployedUrl, { margin: 1, width: 128 })
        .then(setDeployedQr)
        .catch((err) => console.error('Failed to generate printable deployed URL QR Code:', err));
    }
  }, [data.deployedUrl]);

  const brandingHeader = (
    <div className="absolute top-6 right-6 sm:right-8 flex items-center gap-1.5 text-xs select-none pointer-events-none">
      <img src="/logo.png" alt="Incubateur Logo" className="h-6 w-auto object-contain" />
      <span className="font-sans text-[10px] font-semibold text-gray-900">L'Incubateur Express</span>
      <span className="text-orange-500 font-mono text-[9px] lowercase">x</span>
      <img src="/Orange_logo.svg" alt="Orange Logo" className="h-4.5 w-auto rounded-[2px]" />
    </div>
  );

  return (
    <div className={`${previewMode ? 'block' : 'hidden print:block'} bg-white text-black p-4 md:p-8 font-sans min-h-screen`}>
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* PAGE 1: COVER & CONTACT PROFILE */}
        <div className="flex flex-col justify-between print:min-h-[260mm] min-h-0 border-4 border-orange-500 p-6 sm:p-12 relative rounded-2xl">
          {brandingHeader}
          <div className="space-y-10">
            {/* Logo and Header */}
            <div className="text-center space-y-6 pt-8">
              <div className="flex justify-center pb-2">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500">
                  <path d="M4 12L8 4L12 12M12 12L16 20L20 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 12L16 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-xs uppercase tracking-widest text-orange-600 font-bold bg-orange-100 px-4 py-1.5 rounded-full inline-block">
                Station Entrepreneur — L'Incubateur Express
              </span>
              <h1 className="text-5xl font-black text-gray-950 uppercase tracking-wide leading-tight break-words max-w-full">
                {data.name || 'Votre Projet'}
              </h1>
              <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full" />
              <p className="text-lg text-gray-600 font-medium mt-4">
                Rapport d'Incubation Express & Étude de Marché Locale
              </p>
            </div>

            {/* General Project Info */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
                <span>💡</span> L'Idée de Projet
              </h3>
              <p className="text-gray-700 leading-relaxed italic text-base whitespace-pre-wrap">
                "{data.idea}"
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm text-left">
                <div>
                  <span className="font-semibold text-gray-500">Localisation :</span>
                  <p className="text-gray-900 font-bold mt-0.5">{data.location}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-500">Date de Génération :</span>
                  <p className="text-gray-900 mt-0.5">{currentDate}</p>
                </div>
              </div>
            </div>

            {/* Profile / Contact block */}
            {data.userProfile && (
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
                  <span>👤</span> Profil de l'Entrepreneur & Contact
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-sm text-left">
                  <div>
                    <span className="font-semibold text-gray-500">Nom Complet :</span>
                    <p className="text-gray-900 font-bold mt-0.5 break-words">{data.userProfile.fullName || 'Non spécifié'}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-500">Statut Professionnel :</span>
                    <p className="text-gray-900 mt-0.5 break-words">{data.userProfile.status || 'Non spécifié'}</p>
                  </div>
                  <div className="overflow-hidden">
                    <span className="font-semibold text-gray-500">Adresse E-mail :</span>
                    <p className="text-gray-900 mt-0.5 font-mono break-all">{data.userProfile.email || 'Non spécifié'}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-500">Numéro WhatsApp :</span>
                    <p className="text-gray-900 mt-0.5 font-mono font-semibold text-orange-600 break-words">{data.userProfile.whatsapp || 'Non spécifié'}</p>
                  </div>
                  {data.userProfile.expectation && data.userProfile.expectation.length > 0 && (
                    <div className="sm:col-span-2">
                      <span className="font-semibold text-gray-500">Attentes vis-à-vis de l'Incubateur :</span>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {data.userProfile.expectation.map((exp, idx) => (
                          <span key={idx} className="bg-orange-50 text-orange-700 text-xs font-semibold px-2.5 py-1.5 rounded border border-orange-100 break-words max-w-full">
                            {exp}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="text-center text-xs text-gray-400 mt-auto border-t border-gray-150 pt-4">
            Ce rapport confidentiel a été généré via le Studio Entrepreneur. Document officiel d'incubation. Page 1
          </div>
        </div>

        {/* PAGE 2: BUSINESS MODEL CANVAS */}
        <div style={{ pageBreakBefore: 'always' }} className="flex flex-col justify-between print:min-h-[260mm] min-h-0 p-8 relative">
          {brandingHeader}
          <div className="space-y-6">
            <div className="border-b-2 border-orange-500 pb-3 text-left">
              <h2 className="text-2xl font-extrabold text-gray-950 uppercase tracking-wider">
                2. Business Model Canvas
              </h2>
              <p className="text-xs text-gray-500 mt-1">Structure stratégique globale de {data.name}</p>
            </div>

            {/* Horizontal Row List BMC Layout */}
            <div className="space-y-3.5 text-xs text-left">
              
              {/* Partenaires Clés */}
              <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 hover:bg-gray-100/50 transition">
                <div className="flex items-center gap-2 w-full sm:w-48 flex-shrink-0 sm:border-r border-gray-200 sm:pr-4 pb-1 sm:pb-0 border-b sm:border-b-0">
                  <span className="text-base">🤝</span>
                  <h3 className="font-bold text-gray-900 uppercase tracking-wide text-[9.5px]">Partenaires Clés</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-xs flex-grow whitespace-pre-wrap">{data.strategy?.bmc.partners}</p>
              </div>

              {/* Activités Clés */}
              <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 hover:bg-gray-100/50 transition">
                <div className="flex items-center gap-2 w-full sm:w-48 flex-shrink-0 sm:border-r border-gray-200 sm:pr-4 pb-1 sm:pb-0 border-b sm:border-b-0">
                  <span className="text-base">⚡</span>
                  <h3 className="font-bold text-gray-900 uppercase tracking-wide text-[9.5px]">Activités Clés</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-xs flex-grow whitespace-pre-wrap">{data.strategy?.bmc.activities}</p>
              </div>

              {/* Ressources Clés */}
              <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 hover:bg-gray-100/50 transition">
                <div className="flex items-center gap-2 w-full sm:w-48 flex-shrink-0 sm:border-r border-gray-200 sm:pr-4 pb-1 sm:pb-0 border-b sm:border-b-0">
                  <span className="text-base">🛠️</span>
                  <h3 className="font-bold text-gray-900 uppercase tracking-wide text-[9.5px]">Ressources Clés</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-xs flex-grow whitespace-pre-wrap">{data.strategy?.bmc.resources}</p>
              </div>

              {/* Propositions de Valeur */}
              <div className="p-3.5 bg-orange-50/40 border border-orange-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 hover:bg-orange-50/60 transition">
                <div className="flex items-center gap-2 w-full sm:w-48 flex-shrink-0 sm:border-r border-orange-200 sm:pr-4 pb-1 sm:pb-0 border-b sm:border-b-0">
                  <span className="text-base">💎</span>
                  <h3 className="font-bold text-orange-700 uppercase tracking-wide text-[9.5px]">Prop. de Valeur</h3>
                </div>
                <p className="text-gray-900 font-semibold leading-relaxed text-xs flex-grow whitespace-pre-wrap">{data.strategy?.bmc.valueProp}</p>
              </div>

              {/* Relations Clients */}
              <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 hover:bg-gray-100/50 transition">
                <div className="flex items-center gap-2 w-full sm:w-48 flex-shrink-0 sm:border-r border-gray-200 sm:pr-4 pb-1 sm:pb-0 border-b sm:border-b-0">
                  <span className="text-base">❤️</span>
                  <h3 className="font-bold text-gray-900 uppercase tracking-wide text-[9.5px]">Relations Clients</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-xs flex-grow whitespace-pre-wrap">{data.strategy?.bmc.relations}</p>
              </div>

              {/* Canaux */}
              <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 hover:bg-gray-100/50 transition">
                <div className="flex items-center gap-2 w-full sm:w-48 flex-shrink-0 sm:border-r border-gray-200 sm:pr-4 pb-1 sm:pb-0 border-b sm:border-b-0">
                  <span className="text-base">📣</span>
                  <h3 className="font-bold text-gray-900 uppercase tracking-wide text-[9.5px]">Canaux</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-xs flex-grow whitespace-pre-wrap">{data.strategy?.bmc.channels}</p>
              </div>

              {/* Segments Clients */}
              <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 hover:bg-gray-100/50 transition">
                <div className="flex items-center gap-2 w-full sm:w-48 flex-shrink-0 sm:border-r border-gray-200 sm:pr-4 pb-1 sm:pb-0 border-b sm:border-b-0">
                  <span className="text-base">🎯</span>
                  <h3 className="font-bold text-gray-900 uppercase tracking-wide text-[9.5px]">Segments Clients</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-xs flex-grow whitespace-pre-wrap">{data.strategy?.bmc.segments}</p>
              </div>

              {/* Structure de Coûts */}
              <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 hover:bg-gray-100/50 transition">
                <div className="flex items-center gap-2 w-full sm:w-48 flex-shrink-0 sm:border-r border-gray-200 sm:pr-4 pb-1 sm:pb-0 border-b sm:border-b-0">
                  <span className="text-base">💸</span>
                  <h3 className="font-bold text-gray-900 uppercase tracking-wide text-[9.5px]">Structure de Coûts</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-xs flex-grow whitespace-pre-wrap">{data.strategy?.bmc.costs}</p>
              </div>

              {/* Flux de Revenus */}
              <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 hover:bg-gray-100/50 transition">
                <div className="flex items-center gap-2 w-full sm:w-48 flex-shrink-0 sm:border-r border-gray-200 sm:pr-4 pb-1 sm:pb-0 border-b sm:border-b-0">
                  <span className="text-base">💰</span>
                  <h3 className="font-bold text-gray-900 uppercase tracking-wide text-[9.5px]">Flux de Revenus</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-xs flex-grow whitespace-pre-wrap">{data.strategy?.bmc.revenues}</p>
              </div>

            </div>
          </div>

          <div className="text-center text-xs text-gray-400 mt-auto border-t border-gray-150 pt-4">
            Rapport Confidentiel — {data.name} — Page 2
          </div>
        </div>

        {/* PAGE 3: LOCAL MARKET STUDY */}
        <div style={{ pageBreakBefore: 'always' }} className="flex flex-col justify-between print:min-h-[260mm] min-h-0 p-8 relative">
          {brandingHeader}
          <div className="space-y-6">
            <div className="border-b-2 border-orange-500 pb-3 text-left">
              <h2 className="text-2xl font-extrabold text-gray-950 uppercase tracking-wider">
                3. Étude de Marché Locale pour {data.location}
              </h2>
              <p className="text-xs text-gray-500 mt-1">Analyse approfondie de l'écosystème local et des opportunités</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-left">
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-2 hover:border-orange-300 transition">
                <h3 className="font-bold text-orange-600 uppercase tracking-wide text-xs">📈 Opportunités Locales</h3>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{data.strategy?.marketStudy.opportunities}</p>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-2 hover:border-orange-300 transition">
                <h3 className="font-bold text-orange-600 uppercase tracking-wide text-xs">👥 Concurrents Régionaux</h3>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{data.strategy?.marketStudy.competitors}</p>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-2 hover:border-orange-300 transition">
                <h3 className="font-bold text-orange-600 uppercase tracking-wide text-xs">📊 Chiffres-Clés de la Région</h3>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{data.strategy?.marketStudy.keyFigures}</p>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-2 hover:border-orange-300 transition">
                <h3 className="font-bold text-orange-600 uppercase tracking-wide text-xs">🤝 Partenariats Locaux Recommandés</h3>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{data.strategy?.marketStudy.partnerships}</p>
              </div>
            </div>
          </div>

          <div className="text-center text-xs text-gray-400 mt-auto border-t border-gray-150 pt-4">
            Rapport Confidentiel — {data.name} — Page 3
          </div>
        </div>

        {/* PAGE 4: FINANCIAL PLAN */}
        <div style={{ pageBreakBefore: 'always' }} className="flex flex-col justify-between print:min-h-[260mm] min-h-0 p-8 relative">
          {brandingHeader}
          <div className="space-y-6">
            <div className="border-b-2 border-orange-500 pb-3 text-left">
              <h2 className="text-2xl font-extrabold text-gray-950 uppercase tracking-wider">
                4. Plan Financier & Budget
              </h2>
              <p className="text-xs text-gray-500 mt-1">Prévisions financières, investissement et objectifs de rentabilité</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-left">
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-2 col-span-1">
                <span className="text-2xl">💰</span>
                <h3 className="font-bold text-gray-500 uppercase tracking-wide text-xs">Capital de Départ Estimé</h3>
                <p className="text-2xl font-black text-orange-600">{data.strategy?.financialPlan?.startupCapital || '50 000 MAD'}</p>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-2 col-span-1">
                <span className="text-2xl">📈</span>
                <h3 className="font-bold text-gray-500 uppercase tracking-wide text-xs">Chiffre d'Affaires Visé (An 1)</h3>
                <p className="text-2xl font-black text-gray-900">{data.strategy?.financialPlan?.revenueGoal || '150 000 MAD'}</p>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-2 col-span-1">
                <span className="text-2xl">⏳</span>
                <h3 className="font-bold text-gray-500 uppercase tracking-wide text-xs">Délai de Rentabilité</h3>
                <p className="text-2xl font-black text-gray-900">{data.strategy?.financialPlan?.breakEven || '6 mois'}</p>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4 text-left text-sm">
              <h3 className="font-bold text-orange-600 uppercase tracking-wide text-xs border-b border-gray-200 pb-1.5 flex items-center gap-2">
                <span>🛠️</span> Principaux Postes de Dépenses Initiales
              </h3>
              <ul className="space-y-2.5 text-gray-800 list-none pl-0">
                {data.strategy?.financialPlan?.expenses?.map((expense, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{expense}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="text-center text-xs text-gray-400 mt-auto border-t border-gray-150 pt-4">
            Rapport Confidentiel — {data.name} — Page 4
          </div>
        </div>

        {/* PAGE 5: MARKETING & ACQUISITION STRATEGY */}
        <div style={{ pageBreakBefore: 'always' }} className="flex flex-col justify-between print:min-h-[260mm] min-h-0 p-8 relative">
          {brandingHeader}
          <div className="space-y-6">
            <div className="border-b-2 border-orange-500 pb-3 text-left">
              <h2 className="text-2xl font-extrabold text-gray-950 uppercase tracking-wider">
                5. Stratégie Marketing & Acquisition
              </h2>
              <p className="text-xs text-gray-500 mt-1">Canaux d'acquisition et plan de commercialisation pour attirer les clients</p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4 text-left text-sm">
              <h3 className="font-bold text-orange-600 uppercase tracking-wide text-xs border-b border-gray-200 pb-1.5 flex items-center gap-2">
                <span>🎯</span> Profil de la Clientèle Cible
              </h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{data.strategy?.marketingStrategy?.targetClientDescription}</p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4 text-left text-sm">
              <h3 className="font-bold text-orange-600 uppercase tracking-wide text-xs border-b border-gray-200 pb-1.5 flex items-center gap-2">
                <span>📣</span> Canaux d'Acquisition Recommandés
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {data.strategy?.marketingStrategy?.channels?.map((channel, idx) => (
                  <div key={idx} className="bg-white border border-gray-150 p-3.5 rounded-xl text-center shadow-sm font-semibold text-gray-800 text-xs">
                    {channel}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4 text-left text-sm">
              <h3 className="font-bold text-orange-600 uppercase tracking-wide text-xs border-b border-gray-200 pb-1.5 flex items-center gap-2">
                <span>🚀</span> Plan de Lancement Opérationnel
              </h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{data.strategy?.marketingStrategy?.launchPlan}</p>
            </div>
          </div>

          <div className="text-center text-xs text-gray-400 mt-auto border-t border-gray-150 pt-4">
            Rapport Confidentiel — {data.name} — Page 5
          </div>
        </div>

        {/* PAGE 6: BUSINESS CONCEPT & ROADMAP */}
        <div style={{ pageBreakBefore: 'always' }} className="flex flex-col justify-between print:min-h-[260mm] min-h-0 p-8 relative">
          {brandingHeader}
          <div className="space-y-6">
            <div className="border-b-2 border-orange-500 pb-3 text-left">
              <h2 className="text-2xl font-extrabold text-gray-950 uppercase tracking-wider">
                6. Concept Business & Plan d'Action
              </h2>
              <p className="text-xs text-gray-500 mt-1">L'exécution de la vision et les 3 prochaines étapes clés</p>
            </div>

            {/* Concept Business Details */}
            {data.clarification && (
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3 text-sm text-left">
                <h3 className="font-bold text-orange-600 uppercase tracking-wide text-xs border-b border-gray-200 pb-1.5">
                  💡 Synthèse du Concept Business
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="font-semibold text-gray-500">Le Problème Résolu :</span>
                    <p className="text-gray-700 mt-0.5 leading-relaxed whitespace-pre-wrap">{data.clarification.problem}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-500">La Solution Apportée :</span>
                    <p className="text-gray-700 mt-0.5 leading-relaxed whitespace-pre-wrap">{data.clarification.solution}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-500">Public Cible :</span>
                    <p className="text-gray-700 mt-0.5 leading-relaxed whitespace-pre-wrap">{data.clarification.target}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-500">L'Offre Commerciale :</span>
                    <p className="text-gray-700 mt-0.5 leading-relaxed whitespace-pre-wrap">{data.clarification.offer}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Action plan */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4 text-left">
              <h3 className="font-bold text-orange-600 uppercase tracking-wide text-xs border-b border-gray-200 pb-1.5">
                🚀 Plan d'Action Immédiat (3 Actions Clés)
              </h3>
              <ol className="space-y-3 text-sm text-gray-800 list-none pl-0">
                {data.strategy?.nextActions?.map((action, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 border border-orange-200 text-orange-700 font-bold text-xs flex items-center justify-center">
                      {i + 1}
                    </span>
                    <p className="leading-relaxed text-gray-700 font-medium whitespace-pre-wrap">{action}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Deployment block */}
            {data.deployedUrl && (
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-2 text-left text-sm">
                <h3 className="font-bold text-orange-600 uppercase tracking-wide text-xs border-b border-gray-200 pb-1.5">
                  🌐 Présence en Ligne & Site Web
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">
                  Votre landing page a été générée et déployée en ligne sur le réseau de distribution mondial.
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                  <div className="bg-white p-2 rounded-xl border border-gray-200">
                    {deployedQr ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img 
                        src={deployedQr} 
                        alt="QR Code" 
                        className="w-16 h-16" 
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-200 animate-pulse rounded-md" />
                    )}
                  </div>
                  <div>
                    <span className="font-semibold text-gray-500 text-xs">Adresse publique du site :</span>
                    <p className="text-orange-600 font-mono font-bold text-xs mt-0.5 break-all">
                      {data.deployedUrl}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="text-center text-xs text-gray-400 mt-auto border-t border-gray-150 pt-4">
            Fin du Rapport — Studio Entrepreneur — Page 6
          </div>
        </div>

      </div>
    </div>
  );
}
