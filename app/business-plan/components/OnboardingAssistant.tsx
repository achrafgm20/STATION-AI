'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Sparkles } from 'lucide-react';

type OnboardingAssistantProps = {
  step: number;
};

const STEP_MESSAGES: Record<number, string> = {
  0: "Bonjour ! Je suis votre Mentor Virtuel Station AI. Écrivez ci-dessous une description simple de votre idée de projet en français ou en arabe (ex: 'un café culturel à Marrakech' ou 'livraison bio à Agadir'). Je vais transformer ce simple prompt en un projet de startup complet en analysant le marché, en créant le Business Model Canvas (BMC), et en codant votre site internet en temps réel !",
  1: "Sélectionnons le lieu d'implantation. Indiquez la ville marocaine ci-dessous pour charger les données économiques réelles. J'analyserai la population locale, la concurrence régionale et les opportunités pour calibrer votre business plan.",
  2: "J'ai métamorphosé votre pitch de départ en 4 piliers stratégiques essentiels pour structurer votre proposition de valeur : le Problème ciblé, votre Client cible, la Solution apportée, et l'Offre commerciale. Vous pouvez cliquer sur n'importe quelle carte pour en éditer les textes.",
  3: "Voici l'Architecture Stratégique complète : le Business Model Canvas (BMC) à gauche et l'Étude de Marché locale à droite. Le BMC détaille vos partenaires, canaux de distribution, coûts et revenus. Prenez le temps d'analyser cette structure.",
  4: "Définissons votre avantage concurrentiel, c'est-à-dire votre facteur de différenciation unique face aux concurrents. J'ai généré des suggestions basées sur votre projet. Sélectionnez-les ou rédigez vos propres arguments.",
  5: "Donnons un nom à votre marque ! Un bon nom de startup doit être court, percutant et mémorable. Sélectionnez l'une des propositions de marque générées par l'IA ou écrivez le nom de votre choix.",
  6: "Faisons connaissance ! Renseignez vos coordonnées de contact. Ces informations permettent aux mentors humains de notre incubateur de concevoir votre dossier d'accompagnement physique et d'évaluer vos besoins de financement.",
  7: "Lancement de la production ! Cliquez sur le bouton 'Déployer' pour que je commence à rédiger le code source (HTML/CSS) de votre landing page en temps réel. Vous pourrez suivre la console de code à gauche et tester le site interactif à droite !",
  8: "Votre projet est incubé avec succès et votre site est en ligne ! Vous pouvez scanner le code QR pour le visiter depuis votre mobile ou télécharger le Rapport d'Incubation PDF complet pour vos dossiers d'investisseurs."
};

const STEP_POINTER_TEXTS: Record<number, string> = {
  0: "Écrivez votre prompt ou votre idée de projet ici !",
  1: "Saisissez votre ville marocaine ici !",
  2: "Cliquez ici pour personnaliser ce pilier de clarification !",
  3: "Cliquez ici pour passer à l'analyse stratégique suivante !",
  4: "Saisissez ou sélectionnez votre avantage concurrentiel unique !",
  5: "Saisissez ou choisissez le nom de votre startup ici !",
  6: "Remplissez vos coordonnées pour valider votre fiche de membre !",
  7: "Cliquez ici pour générer le code source et lancer le déploiement !",
  8: "Cliquez ici pour télécharger votre rapport d'incubation PDF complet !"
};

function findTargetElement(step: number): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  switch (step) {
    case 0:
      return document.querySelector('textarea[placeholder*="idée de projet"]');
    case 1:
      return document.querySelector('input[placeholder*="Agadir"]');
    case 2:
      return document.querySelector('.grid button');
    case 3:
      {
        const buttons = Array.from(document.querySelectorAll('button'));
        return buttons.find(b => b.textContent?.includes('Suivant')) || null;
      }
    case 4:
      return document.querySelector('input[placeholder*="ingré"]');
    case 5:
      return document.querySelector('input[placeholder*="nom de l\'entreprise"]') || document.querySelector('.flex-wrap button');
    case 6:
      return document.querySelector('input[placeholder*="Goumri"]');
    case 7:
      {
        const buttons = Array.from(document.querySelectorAll('button'));
        return buttons.find(b => b.textContent?.includes('Générer')) || null;
      }
    case 8:
      {
        const buttons = Array.from(document.querySelectorAll('button'));
        return buttons.find(b => b.textContent?.includes('Rapport')) || null;
      }
    default:
      return null;
  }
}

function AnimatedExplainText({ text }: { text: string }) {
  const words = text.split(" ");
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.02 } as const,
    },
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 150,
      } as const,
    },
    hidden: {
      opacity: 0,
      y: 3,
    },
  };

  return (
    <motion.span
      variants={container}
      initial="hidden"
      animate="visible"
      className="inline-flex flex-wrap gap-x-1"
    >
      {words.map((word, idx) => (
        <motion.span variants={child} key={idx} className="inline-block">
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function OnboardingAssistant({ step }: OnboardingAssistantProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [coords, setCoords] = useState<{ top: number; left: number; width: number; height: number } | null>(null);

  // Reset the hidden state on mount so it doesn't get permanently lost across refreshes
  useEffect(() => {
    localStorage.removeItem('hide_onboarding_assistant');
    setIsVisible(true);
  }, []);

  // Recalculate target coordinates on step change, resize, scroll, or expand
  useEffect(() => {
    if (!isExpanded || !isVisible) {
      setCoords(null);
      return;
    }

    const updateCoords = () => {
      const el = findTargetElement(step);
      if (el && el.isConnected) {
        const rect = el.getBoundingClientRect();
        setCoords({
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height
        });
      } else {
        setCoords(null);
      }
    };

    // Run initially and set a small timeout to let the DOM settle
    updateCoords();
    const timeout = setTimeout(updateCoords, 300);

    // Watch for scroll and resize
    window.addEventListener('resize', updateCoords);
    window.addEventListener('scroll', updateCoords, { passive: true });

    // Poll periodically to catch lazy loads/animations
    const interval = setInterval(updateCoords, 1000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
      window.removeEventListener('resize', updateCoords);
      window.removeEventListener('scroll', updateCoords);
    };
  }, [step, isExpanded, isVisible]);

  const handleClosePermanently = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Floating Pointer Overlay on the page */}
      {coords && STEP_POINTER_TEXTS[step] && (
        <div className="fixed top-0 left-0 w-screen h-screen pointer-events-none z-40 print:hidden">
          {/* Pulsing indicator dot with smooth layout transition */}
          <motion.div
            className="absolute z-50 pointer-events-none"
            animate={{
              top: coords.top - 8,
              left: coords.left + (coords.width / 2),
            }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            style={{
              transform: 'translate(-50%, -50%)',
            }}
          >
            <span className="relative flex h-5 w-5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-orange opacity-75"></span>
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-orange opacity-40 [animation-delay:0.5s]"></span>
              <span className="relative inline-flex rounded-full h-5 w-5 bg-primary-orange shadow-[0_0_12px_#FF7900] border-2 border-white"></span>
            </span>
          </motion.div>

          {/* Guiding speech bubble wrapper with smooth transition */}
          <motion.div
            className="absolute"
            animate={{
              top: coords.top + coords.height + 10,
              left: coords.left + (coords.width / 2),
            }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            style={{
              transform: 'translateX(-50%)',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', damping: 15, stiffness: 120 }}
              className="w-60 bg-zinc-950/95 border border-primary-orange/30 rounded-xl p-3 shadow-[0_16px_36px_rgba(255,121,0,0.15)] backdrop-blur-md text-left relative"
            >
              {/* Arrow pointing up */}
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-zinc-950 border-t border-l border-primary-orange/30 transform rotate-45" />
              
              <div className="flex items-start gap-2 relative z-10">
                {/* Mini avatar */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/ai-avatar.png"
                  alt="Mini Avatar"
                  className="w-6 h-6 rounded-full border border-primary-orange/40 object-cover mt-0.5 flex-shrink-0"
                />
                <div>
                  <p className="text-[10px] font-sans text-gray-200 font-semibold leading-relaxed">
                    {STEP_POINTER_TEXTS[step]}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}

      {/* Main Assistant Bubble bottom-right */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end print:hidden">
        <AnimatePresence mode="wait">
          {isExpanded ? (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.9 }}
              transition={{ type: 'spring', damping: 20, stiffness: 120 }}
              className="w-full max-w-[350px] bg-zinc-950/85 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_24px_50px_rgba(0,0,0,0.6)] p-4 overflow-hidden relative"
            >
              {/* Ambient neon light in background */}
              <div className="absolute -top-12 -left-12 w-28 h-28 bg-primary-orange/15 rounded-full blur-2xl pointer-events-none animate-pulse" />
              <div className="absolute -bottom-12 -right-12 w-28 h-28 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3 relative z-10">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/ai-avatar.png"
                      alt="AI Mentor Avatar"
                      className="w-10 h-10 rounded-full object-cover border border-primary-orange/40 shadow-[0_0_10px_rgba(255,121,0,0.3)]"
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-zinc-950 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white flex items-center gap-1 font-sans">
                      <span>Mentor Station AI</span>
                      <Sparkles className="w-3.5 h-3.5 text-primary-orange animate-pulse" />
                    </h4>
                    <span className="text-[10px] text-text-secondary">En ligne</span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="p-1 text-text-secondary hover:text-white hover:bg-white/5 rounded-md transition-colors cursor-pointer"
                    title="Réduire"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleClosePermanently}
                    className="p-1 text-text-secondary hover:text-red-400 hover:bg-white/5 rounded-md transition-colors cursor-pointer"
                    title="Ne plus afficher"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Bubble text with word-by-word fade animation */}
              <div className="text-left py-1 relative z-10 min-h-[60px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-gray-200 leading-relaxed font-sans"
                  >
                    <AnimatedExplainText text={STEP_MESSAGES[step] || "Je suis là pour vous guider."} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom action links */}
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5 text-[10px] text-text-secondary relative z-10 font-sans">
                <button
                  onClick={handleClosePermanently}
                  className="hover:text-red-400 transition-colors cursor-pointer"
                >
                  Masquer l'assistant
                </button>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="bg-white/5 hover:bg-white/10 text-white font-medium px-2.5 py-1 rounded-md border border-white/5 transition-colors cursor-pointer"
                >
                  Compris !
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.button
              key="collapsed"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -6, 0]
              }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{
                y: {
                  repeat: Infinity,
                  duration: 3,
                  ease: "easeInOut"
                },
                default: { type: 'spring', damping: 15 }
              }}
              whileHover={{ scale: 1.08 }}
              onClick={() => setIsExpanded(true)}
              className="group relative flex items-center justify-center p-0.5 rounded-full bg-zinc-950 border border-white/10 shadow-2xl cursor-pointer"
            >
              {/* Circular glowing outline */}
              <div className="absolute inset-0 rounded-full border border-primary-orange/45 blur-[2px] animate-pulse" />
              
              {/* Pulsing ring */}
              <span className="absolute inset-0 rounded-full border border-primary-orange animate-ping opacity-25" />
              
              {/* Avatar Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/ai-avatar.png"
                alt="AI Mentor Avatar"
                className="w-12 h-12 rounded-full object-cover border border-primary-orange/20 group-hover:border-primary-orange/40 transition-colors"
              />
              
              {/* Pulse Indicator */}
              <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-zinc-950 flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              </span>

              {/* Hover Tooltip */}
              <span className="absolute right-14 bg-zinc-900 border border-white/10 text-white text-[10px] font-semibold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-md">
                Besoin d'aide ?
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
