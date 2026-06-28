'use client';

import { Play, Image, FileText, Code, Folder, Download, Send, Mic, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const FEATURES = [
  {
    badge: '🎙️ Transcription IA',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/10',
    title: 'Transcription audio pour un texte rapide et précis',
    description: 'Convertissez automatiquement la parole en texte éditable en temps réel. Parfait pour vos comptes-rendus, notes vocales et réunions grâce à notre reconnaissance vocale avancée.',
    cta: 'Commencer',
  },
  {
    badge: '✨ Chat intelligent',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/10',
    title: 'Une expérience de chat fluide et intelligente',
    description: 'Un assistant conversationnel qui comprend vos questions en profondeur, formule des réponses claires et résout vos tâches complexes instantanément.',
    cta: 'Commencer',
  },
  {
    badge: '👤 Assistant temporel',
    badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/10',
    title: 'Un assistant pour optimiser votre temps',
    description: 'Laissez l\'IA planifier vos livrables, structurer vos documents et organiser vos fichiers clés de manière autonome.',
    cta: 'Commencer',
  }
];

export default function FeaturesShowcase() {
  const renderVisual = (index: number) => {
    if (index === 0) {
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-rose-500 to-orange-500 flex items-center justify-center p-6">
          <div className="w-full max-w-[320px] bg-black/60 border border-white/10 backdrop-blur-xl rounded-2xl p-4 sm:p-5 shadow-2xl text-left">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:scale-105 transition-transform flex-shrink-0 cursor-pointer">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
              <div className="flex-grow">
                <div className="text-[10px] font-bold text-white/50 tracking-wider font-mono">11:06 AM – Chris</div>
                <div className="flex gap-1 items-center h-4 mt-1">
                  {[30, 60, 45, 80, 50, 75, 40, 65, 35, 55, 90, 45, 20].map((h, i) => (
                    <div 
                      key={i} 
                      className="w-[2px] bg-white/80 rounded-full" 
                      style={{ 
                        height: `${h}%`,
                        opacity: i % 2 === 0 ? 0.4 : 0.9 
                      }} 
                    />
                  ))}
                </div>
              </div>
            </div>
            
            <div className="h-[1px] bg-white/5 my-4" />
            
            <div className="space-y-1.5">
              <span className="text-[9px] uppercase tracking-widest text-emerald-400 font-bold font-mono">🎙️ Transcription</span>
              <p className="text-xs text-white/80 leading-relaxed italic">
                “Oui, c'est fait. Je pense que lundi et mercredi sont très chargés, mais jeudi est plutôt libre.”
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (index === 1) {
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center p-6">
          <div className="w-full max-w-[320px] bg-black/60 border border-white/10 backdrop-blur-xl rounded-2xl p-4 sm:p-5 shadow-2xl text-left flex flex-col justify-between h-[180px]">
            {/* Quick Actions Tags */}
            <div className="flex flex-wrap gap-1.5">
              <div className="bg-white/15 border border-white/5 rounded-full px-2 py-0.5 text-[9px] text-white font-medium flex items-center gap-1 cursor-pointer hover:bg-white/20 transition-all">
                <Image className="w-2.5 h-2.5" /> Créer image
              </div>
              <div className="bg-white/15 border border-white/5 rounded-full px-2 py-0.5 text-[9px] text-white font-medium flex items-center gap-1 cursor-pointer hover:bg-white/20 transition-all">
                <FileText className="w-2.5 h-2.5" /> Résumer texte
              </div>
              <div className="bg-white/15 border border-white/5 rounded-full px-2 py-0.5 text-[9px] text-white font-medium flex items-center gap-1 cursor-pointer hover:bg-white/20 transition-all">
                <Code className="w-2.5 h-2.5" /> Code
              </div>
            </div>

            {/* Input Bar */}
            <div className="w-full bg-black/45 border border-white/10 rounded-full px-3.5 py-2 flex items-center justify-between">
              <span className="text-[11px] text-white/40">Poser une question...</span>
              <div className="flex items-center gap-2 text-white/50">
                <Mic className="w-3.5 h-3.5 hover:text-white transition-colors cursor-pointer" />
                <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
                  <Send className="w-2.5 h-2.5 ml-0.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-600 to-amber-500 flex items-center justify-center p-6">
        <div className="w-full max-w-[320px] bg-black/60 border border-white/10 backdrop-blur-xl rounded-2xl p-4 sm:p-5 shadow-2xl text-left flex flex-col gap-3.5">
          {/* Avatar and Info */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-white/10 border border-white/10 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-white leading-none">Assistant IA</div>
              <div className="text-[8px] text-white/40 mt-0.5 font-mono">il y a 2m</div>
            </div>
          </div>

          <p className="text-xs text-white/80 leading-normal">
            “J'ai généré votre dossier stratégique complet pour votre projet. Il est prêt au téléchargement ci-dessous.”
          </p>

          {/* Download Box */}
          <div className="w-full bg-white/5 border border-white/5 rounded-xl p-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 text-white">
                <Folder className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-bold text-white truncate">Dossier_Strategique.pdf</div>
                <div className="text-[8px] text-white/40 mt-0.5 font-mono">4.2 MB</div>
              </div>
            </div>
            <div className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 shadow hover:scale-105 transition-transform cursor-pointer">
              <Download className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* HEADER SECTION (WHITE BG) */}
      <section id="Fonctionnalités" className="bg-white py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-black/60 bg-black/5 border border-black/10 px-4 py-1.5 rounded-full inline-block mb-4 font-sans">
              Fonctionnalités Clés
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-black mb-6 leading-[1.1] font-sans">
              Propulsez votre vision avec la puissance de l&apos;IA
            </h2>
            <p className="text-sm sm:text-base text-black/60 max-w-2xl mx-auto leading-relaxed font-sans">
              De la transcription brute à la planification stratégique et au déploiement en direct, explorez nos outils conçus pour accélérer votre lancement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FEATURES SHOWCASE (VIDEO BG) */}
      <section className="relative bg-black border-t border-white/5 py-16 lg:py-24 overflow-hidden">
        {/* Background Video Element */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-black">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          >
            <source src="/iWlVr4qV5BuFxjhc6g7QcPK5o.mp4" type="video/mp4" />
          </video>
          
          {/* Soft vignette/gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.3)_0%,rgba(0,0,0,0.95)_100%)] z-[1]" />
          
          {/* Noise texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.02] mix-blend-soft-light z-[2]"
            style={{
              backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')",
            }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 flex flex-col gap-24 lg:gap-32">

        {FEATURES.map((feat, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={index}
              className={`flex flex-col gap-12 lg:gap-16 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
              }`}
            >
              {/* Left Column: Text Content */}
              <motion.div 
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full lg:w-1/2 flex flex-col text-left"
              >
                {/* Badge */}
                <div className="flex">
                  <span className={`text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full border inline-block mb-6 ${feat.badgeColor}`}>
                    {feat.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4 leading-tight">
                  {feat.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-white/60 leading-relaxed mb-6">
                  {feat.description}
                </p>

                {/* CTA Button */}
                <div className="flex">
                  <Link
                    href="#accueil"
                    onClick={(e) => {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      const textarea = document.querySelector('textarea');
                      if (textarea) textarea.focus();
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-white/80 border border-white/10 hover:border-white/30 hover:text-white px-4 py-2.5 rounded-full transition-all duration-300 bg-white/5 backdrop-blur-sm"
                  >
                    {feat.cta} <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </motion.div>

              {/* Right Column: Gradient Visual Card */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, x: isEven ? 40 : -40 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full lg:w-1/2 relative aspect-square max-w-[480px] rounded-3xl overflow-hidden border border-white/5 bg-black/40 shadow-2xl"
              >
                {renderVisual(index)}
              </motion.div>
            </div>
          );
        })}
      </div>
      </section>
    </>
  );
}
