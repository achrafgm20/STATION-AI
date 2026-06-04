'use client';

import { Mic, Sparkles, LayoutGrid, Terminal, Globe, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HowItWorks() {
  return (
    <section id="le-parcours" className="relative bg-black py-24 sm:py-32 overflow-hidden z-20 border-t border-white/5">
      {/* Background glow effects */}
      <div className="absolute left-[-20%] top-[20%] w-[600px] h-[600px] rounded-full bg-white/5 blur-[150px] pointer-events-none" />
      <div className="absolute right-[-15%] bottom-[10%] w-[600px] h-[600px] rounded-full bg-white/5 blur-[150px] pointer-events-none" />

      <div className="container relative max-w-6xl mx-auto px-4">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-24 sm:mb-32"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-white bg-white/10 border border-white/10 px-4 py-1.5 rounded-full inline-block mb-4">
            Guide de l'Incubation Express
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1] font-sans">
            Comment fonctionne <br />
            le <span className="font-serif italic text-white">Studio Créatif</span> ?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            Nous avons compressé des semaines de développement et de stratégie entrepreneuriale en un parcours interactif de 3 minutes chrono. Voici les détails de l'expérience étape par étape.
          </p>
        </motion.div>

        {/* Detailed Rows Layout */}
        <div className="space-y-24 sm:space-y-36 relative">
          {/* Vertical indicator line for timeline */}
          <motion.div 
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-[50%] top-12 bottom-12 w-[1px] bg-gradient-to-b from-white/10 via-white/5 to-white/10 hidden lg:block transform -translate-x-1/2 origin-top" 
          />

          {/* STEP 1 */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 text-left space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-white bg-white/10 border border-white/15 px-3 py-1 rounded-md">
                  Étape 1
                </span>
                <span className="text-xs text-white/40 font-medium uppercase tracking-wider">
                  Durée : 0:00 - 1:00
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
                <Mic className="w-6 h-6 text-white" />
                Le Pitch Brut
              </h3>
              <p className="text-white/60 leading-relaxed text-sm sm:text-base">
                Parlez naturellement et sans filtre de votre projet entrepreneur. Pas besoin d'un discours préparé ou d'un jargon technique : expliquez simplement ce que vous voulez vendre, à qui, et où.
              </p>

              <div className="space-y-3 border-l border-white/20 pl-4 py-1">
                <p className="text-xs sm:text-sm text-white/60">
                  <strong className="text-white font-medium">L'expérience :</strong> Un visualiseur d'ondes sonores s'affiche en direct pendant que vous parlez dans le micro.
                </p>
                <p className="text-xs sm:text-sm text-white/60">
                  <strong className="text-white font-medium">Le moteur IA :</strong> La technologie <span className="text-white font-semibold">Whisper API (Groq)</span> convertit instantanément votre voix en texte brut.
                </p>
              </div>
            </motion.div>

            {/* Right Mockup */}
            <motion.div 
              initial={{ opacity: 0, x: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 w-full"
            >
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-2xl relative overflow-hidden group hover:border-white/20 transition-all duration-300">
                <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                  <span className="text-xs text-white/40 font-mono">Entrée vocale en cours...</span>
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    <span className="w-2 h-2 rounded-full bg-white/10" />
                  </div>
                </div>
                {/* Visualizer animation */}
                <div className="h-16 flex items-center justify-center gap-1.5 mb-6">
                  {[20, 45, 30, 60, 80, 50, 95, 75, 40, 65, 85, 35, 55, 90, 45, 60, 30].map((h, i) => (
                    <div
                      key={i}
                      className="w-1.5 rounded-full bg-white"
                      style={{
                        height: `${h}%`,
                        opacity: i % 2 === 0 ? 0.3 : 0.8,
                        animation: `float-medium ${1 + (i % 3) * 0.4}s ease-in-out infinite alternate`,
                      }}
                    />
                  ))}
                </div>
                <div className="bg-black/60 rounded-xl p-4 border border-white/5 text-xs sm:text-sm text-left text-white/60 italic font-mono leading-relaxed">
                  "Je veux lancer un service de livraison d'ingrédients bio locaux issus des coopératives agricoles pour les habitants d'Agadir..."
                </div>
              </div>
            </motion.div>
          </div>

          {/* STEP 2 */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
            {/* Right Content */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 text-left space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-white bg-white/10 border border-white/15 px-3 py-1 rounded-md">
                  Étape 2
                </span>
                <span className="text-xs text-white/40 font-medium uppercase tracking-wider">
                  Durée : 1:00 - 1:15
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-white" />
                La Clarification
              </h3>
              <p className="text-white/60 leading-relaxed text-sm sm:text-base">
                Votre idée brute est immédiatement analysée, nettoyée et restructurée sous forme de concept business solide. L'IA extrait la moelle épinière de votre vision.
              </p>

              <div className="space-y-3 border-l border-white/20 pl-4 py-1">
                <p className="text-xs sm:text-sm text-white/60">
                  <strong className="text-white font-medium">L'expérience :</strong> Le pitch se transforme instantanément en 4 blocs interactifs modifiables en direct.
                </p>
                <p className="text-xs sm:text-sm text-white/60">
                  <strong className="text-white font-medium">Le moteur IA :</strong> <span className="text-white font-semibold">Llama 3.3 70B</span> sépare votre concept en : Problème, Cible, Solution, et Offre commerciale.
                </p>
              </div>
            </motion.div>

            {/* Left Mockup */}
            <motion.div 
              initial={{ opacity: 0, x: -30, scale: 0.98 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 w-full"
            >
              <div className="grid grid-cols-2 gap-3 bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
                {[
                  { title: 'Le Problème', text: 'Accès limité aux produits bio certifiés à Agadir.' },
                  { title: 'La Cible', text: 'Familles urbaines soucieuses de leur santé.' },
                  { title: 'La Solution', text: 'Une plateforme de distribution directe coopérative.' },
                  { title: "L'Offre", text: 'Paniers hebdomadaires livrés à domicile sous 24h.' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-black/40 border border-white/5 rounded-xl p-3 text-left">
                    <span className="text-[10px] uppercase tracking-wider text-white/80 font-bold font-mono">
                      {item.title}
                    </span>
                    <p className="text-xs text-white/60 mt-1 font-sans leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* STEP 3 */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 text-left space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-white bg-white/10 border border-white/15 px-3 py-1 rounded-md">
                  Étape 3
                </span>
                <span className="text-xs text-white/40 font-medium uppercase tracking-wider">
                  Durée : 1:15 - 1:45
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
                <LayoutGrid className="w-6 h-6 text-white" />
                L'Architecture Stratégique
              </h3>
              <p className="text-white/60 leading-relaxed text-sm sm:text-base">
                Visualisez la structure macro-économique de votre future entreprise. L'IA génère les mécanismes internes de rentabilité et croise ces données avec la reality économique du terrain.
              </p>

              <div className="space-y-3 border-l border-white/20 pl-4 py-1">
                <p className="text-xs sm:text-sm text-white/60">
                  <strong className="text-white font-medium">L'expérience :</strong> Les 9 cases du BMC se remplissent une à une, accompagnées d'une étude de marché locale.
                </p>
                <p className="text-xs sm:text-sm text-white/60">
                  <strong className="text-white font-medium">Le moteur IA :</strong> <span className="text-white font-semibold">Llama 3.3 70B (JSON strict)</span> génère la structure et intègre les opportunités spécifiques à la région.
                </p>
              </div>
            </motion.div>

            {/* Right Mockup */}
            <motion.div 
              initial={{ opacity: 0, x: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 w-full"
            >
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md shadow-2xl space-y-4">
                <div className="flex items-center gap-2 border-b border-white/5 pb-3">
                  <div className="w-2 h-2 rounded-full bg-white/40" />
                  <span className="text-xs font-bold text-white">Business Model Canvas - Généré</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-black/40 border border-white/5 rounded-lg p-2 text-left text-[10px] space-y-1">
                    <span className="font-bold text-white">Partenaires Clés</span>
                    <p className="text-white/40">Coopératives locales, livreurs</p>
                  </div>
                  <div className="bg-black/40 border border-white/5 rounded-lg p-2 text-left text-[10px] space-y-1">
                    <span className="font-bold text-white">Proposition de Valeur</span>
                    <p className="text-white/40">Frais, local, tracé, bio</p>
                  </div>
                  <div className="bg-black/40 border border-white/5 rounded-lg p-2 text-left text-[10px] space-y-1">
                    <span className="font-bold text-white">Segments Clients</span>
                    <p className="text-white/40">Familles d'Agadir, restaurants</p>
                  </div>
                </div>
                <div className="bg-white/5 rounded-lg p-3 border border-white/10 text-left">
                  <span className="text-[10px] font-bold text-white uppercase block mb-1">Étude locale Souss-Massa :</span>
                  <p className="text-[11px] text-white/60 leading-normal">
                    La région Souss-Massa représente le premier pôle agro-industriel du Maroc, offrant un réseau de coopératives directes optimales pour sécuriser vos marges.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* STEP 4 */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
            {/* Right Content */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 text-left space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-white bg-white/10 border border-white/15 px-3 py-1 rounded-md">
                  Étape 4
                </span>
                <span className="text-xs text-white/40 font-medium uppercase tracking-wider">
                  Durée : 1:45 - 2:30
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
                <Terminal className="w-6 h-6 text-white" />
                La Claque Technique
              </h3>
              <p className="text-white/60 leading-relaxed text-sm sm:text-base">
                Passez de la théorie au concret. L'IA prend le relais des développeurs front-end et écrit la structure, les styles, et les sections de votre futur site web à une vitesse surhumaine.
              </p>

              <div className="space-y-3 border-l border-white/20 pl-4 py-1">
                <p className="text-xs sm:text-sm text-white/60">
                  <strong className="text-white font-medium">L'expérience :</strong> L'écran se sépare en deux. À gauche, un éditeur de code virtuel affiche le HTML s'écrivant ligne par ligne. À droite, le site se dessine.
                </p>
                <p className="text-xs sm:text-sm text-white/60">
                  <strong className="text-white font-medium">Le moteur IA :</strong> <span className="text-white font-semibold">Llama 3.3 70B</span> conçoit le code de la landing page (responsive, sémantique, optimisée pour le SEO).
                </p>
              </div>
            </motion.div>

            {/* Left Mockup */}
            <motion.div 
              initial={{ opacity: 0, x: -30, scale: 0.98 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 w-full"
            >
              <div className="bg-black border border-white/10 rounded-2xl overflow-hidden shadow-2xl h-60 flex flex-col text-left">
                <div className="bg-white/5 px-4 py-2 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                  </div>
                  <span className="text-[10px] font-mono text-white/40">editor - index.html</span>
                </div>
                <pre className="p-4 text-[10px] font-mono text-white/80 overflow-y-auto leading-relaxed flex-grow whitespace-pre">
{`<!DOCTYPE html>
<html lang="fr">
<head>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-black text-white">
  <header class="py-4 px-6 flex justify-between">
    <div class="text-white font-bold text-xl">Agadir Bio</div>`}
                </pre>
              </div>
            </motion.div>
          </div>

          {/* STEP 5 */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 text-left space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-white bg-white/10 border border-white/15 px-3 py-1 rounded-md">
                  Étape 5
                </span>
                <span className="text-xs text-white/40 font-medium uppercase tracking-wider">
                  Durée : 2:30 - 3:00
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
                <Globe className="w-6 h-6 text-white" />
                La Mise en Ligne
              </h3>
              <p className="text-white/60 leading-relaxed text-sm sm:text-base">
                Votre projet est officiellement propulsé sur le web. Pas de configuration de serveur, pas de nom de domaine à paramétrer manuellement. Tout est automatisé.
              </p>

              <div className="space-y-3 border-l border-white/20 pl-4 py-1">
                <p className="text-xs sm:text-sm text-white/60">
                  <strong className="text-white font-medium">L'expérience :</strong> Un terminal affiche le statut de déploiement CDN. Une fois terminé, un QR Code unique s'affiche à l'écran.
                </p>
                <p className="text-xs sm:text-sm text-white/60">
                  <strong className="text-white font-medium">Le livrable :</strong> Scannez le QR Code pour ouvrir votre site. Vous pouvez aussi télécharger votre rapport d'incubation PDF.
                </p>
              </div>
            </motion.div>

            {/* Right Mockup */}
            <motion.div 
              initial={{ opacity: 0, x: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 w-full"
            >
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-2xl flex flex-col sm:flex-row items-center gap-6 text-left">
                <div className="bg-white p-2.5 rounded-xl flex-shrink-0">
                  <div className="w-28 h-28 border-2 border-black border-dashed flex items-center justify-center font-mono text-[9px] text-black text-center font-bold">
                    [QR CODE]
                  </div>
                </div>
                <div className="space-y-3 flex-grow">
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-white" /> Projet hébergé avec succès !
                  </h4>
                  <p className="text-xs text-white/60 leading-relaxed">
                    Votre site vitrine est accessible sur un lien public unique. Votre rapport d'incubation est prêt au téléchargement.
                  </p>
                  <div className="flex gap-2">
                    <span className="text-[10px] bg-white/10 border border-white/10 px-2 py-1 rounded text-white font-mono">
                      📄 Rapport.pdf
                    </span>
                    <span className="text-[10px] bg-white text-black px-2 py-1 rounded font-mono font-medium">
                      🔗 Ouvrir le site
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
