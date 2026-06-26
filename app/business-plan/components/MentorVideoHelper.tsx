'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Minimize2, Maximize2, Sparkles, Video } from 'lucide-react';

interface MentorVideoHelperProps {
  step: number;
}

export default function MentorVideoHelper({ step }: MentorVideoHelperProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoSrc, setVideoSrc] = useState<string>(`/videos/step_${step}.mp4`);
  const [fallbackLevel, setFallbackLevel] = useState<number>(0); // 0: step, 1: master, 2: placeholder
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isWiggling, setIsWiggling] = useState(false);

  // Listen to custom highlight event to wiggle the collapsed button
  useEffect(() => {
    const handleWiggle = () => {
      setIsWiggling(true);
      setTimeout(() => {
        setIsWiggling(false);
      }, 1000);
    };
    window.addEventListener('highlight-mentor-video', handleWiggle);
    return () => {
      window.removeEventListener('highlight-mentor-video', handleWiggle);
    };
  }, []);

  // Load minimization preference on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('mentor-minimized');
      if (stored === 'false') {
        setIsExpanded(true);
      }
    }
  }, []);

  // Update src path when step changes and reset fallback state
  useEffect(() => {
    setFallbackLevel(0);
    setVideoSrc(`/videos/step_${step}.mp4`);
    setIsPlaying(true);
  }, [step]);

  // Listen to custom window event to expand the video helper (triggers only once per step)
  useEffect(() => {
    const handleExpand = () => {
      setIsExpanded(true);
      if (typeof window !== 'undefined') {
        localStorage.setItem('mentor-minimized', 'false');
      }
      window.removeEventListener('expand-mentor-video', handleExpand);
    };
    window.addEventListener('expand-mentor-video', handleExpand);
    return () => {
      window.removeEventListener('expand-mentor-video', handleExpand);
    };
  }, [step]);

  // Handle video playback errors by trying other fallbacks
  const handleVideoError = () => {
    if (fallbackLevel === 0) {
      // Step-specific video not found, try the primary master video name from user
      setFallbackLevel(1);
      setVideoSrc('/Rôle_Persona_Mentor_et_Con.mp4');
    } else if (fallbackLevel === 1) {
      // Master video not found, try the existing placeholder video in public folder
      setFallbackLevel(2);
      setVideoSrc('/make_a_new_form_like_this.mp4');
    } else {
      console.warn("No valid mentor video sources could be loaded.");
    }
  };

  // Keep playback state in sync when src or state changes
  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {
          // Autoplay block prevention
          setIsPlaying(false);
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [videoSrc, isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  // Label for each step
  const getStepTitle = () => {
    switch (step) {
      case 0: return "Étape 0 : Votre Pitch Brut";
      case 1: return "Étape 1 : Localisation";
      case 2: return "Étape 2 : Clarification";
      case 3: return "Étape 3 : Business Model Canvas";
      case 4: return "Étape 4 : Détails du Projet";
      case 5: return "Étape 5 : Avantage Unique";
      case 6: return "Étape 6 : Nom de Startup";
      case 7: return "Étape 7 : Profil de Membre";
      case 8: return "Étape 8 : Génération de Code";
      case 9: return "Étape 9 : Finalisation";
      default: return `Étape ${step}`;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 print:hidden font-sans">
      <AnimatePresence mode="wait">
        {isExpanded ? (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 120 }}
            className="w-[360px] sm:w-[440px] bg-zinc-950/90 border border-white/10 rounded-2xl shadow-[0_24px_50px_rgba(0,0,0,0.7)] backdrop-blur-xl p-4 overflow-hidden relative"
          >
            {/* Background Glow */}
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-primary-orange/20 rounded-full blur-2xl pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-white/5 mb-3 relative z-10">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-orange opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-orange"></span>
                </span>
                <span className="text-[11px] font-bold text-white tracking-wide uppercase">
                  Mentor Orange IA
                </span>
              </div>
              <button
                onClick={() => {
                  setIsExpanded(false);
                  if (typeof window !== 'undefined') {
                    localStorage.setItem('mentor-minimized', 'true');
                  }
                }}
                className="p-1 text-white/50 hover:text-white hover:bg-white/5 rounded transition-all cursor-pointer"
                title="Réduire"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Video Box */}
            <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-white/10 bg-black/60 group">
              <video
                ref={videoRef}
                src={videoSrc}
                loop
                muted={isMuted}
                playsInline
                onError={handleVideoError}
                className="w-full h-full object-cover"
              />

              {/* Player Overlay controls */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
                <button
                  onClick={togglePlay}
                  className="p-2 bg-black/60 text-white hover:bg-black/80 rounded-full border border-white/10 transition-all transform hover:scale-115 cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  onClick={toggleMute}
                  className="p-2 bg-black/60 text-white hover:bg-black/80 rounded-full border border-white/10 transition-all transform hover:scale-115 cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>

              {/* Autoplay unmuted indicator overlay */}
              {isMuted && isPlaying && (
                <button
                  onClick={toggleMute}
                  className="absolute bottom-2 right-2 px-2 py-1 bg-primary-orange text-white text-[9px] font-bold rounded-md flex items-center gap-1 shadow-lg cursor-pointer hover:bg-primary-orange/90 transition-all animate-bounce"
                >
                  <VolumeX className="w-2.5 h-2.5" />
                  Activer le son
                </button>
              )}
            </div>

            {/* Description Footer */}
            <div className="mt-3.5 text-left relative z-10">
              <h4 className="text-xs font-bold text-white flex items-center gap-1 font-sans">
                <Sparkles className="w-3.5 h-3.5 text-primary-orange" />
                <span>{getStepTitle()}</span>
              </h4>
              <p className="text-[11px] text-white/60 leading-relaxed mt-1">
                Regardez la vidéo pour comprendre les objectifs de cette étape et comment y répondre au mieux.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="collapsed"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isWiggling ? {
              scale: [1, 1.15, 0.95, 1.1, 0.98, 1],
              rotate: [0, -5, 5, -3, 3, 0],
            } : { opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.05 }}
            transition={isWiggling ? { duration: 0.8, ease: "easeInOut" } : undefined}
            onClick={() => {
              setIsExpanded(true);
              if (typeof window !== 'undefined') {
                localStorage.setItem('mentor-minimized', 'false');
              }
            }}
            className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-zinc-950 border border-white/15 shadow-2xl cursor-pointer"
          >
            {/* Glowing borders */}
            <div className="absolute inset-0 rounded-full border border-primary-orange/40 blur-[2px] animate-pulse" />
            <span className="absolute inset-0 rounded-full border border-primary-orange animate-ping opacity-20" />

            <Video className="w-4.5 h-4.5 text-white relative z-10" />
            <span className="text-white text-xs font-semibold tracking-wide relative z-10 pr-0.5 select-none animate-pulse">
              Guide Vidéo
            </span>

            {/* Hover tooltip */}
            <span className="absolute right-0 bottom-14 bg-zinc-900 border border-white/10 text-white text-[10px] font-semibold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-md">
              Voir le Mentor Orange
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
