'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Mic, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { transcribeAudio } from '../actions/ai';
import MentorVideoHelper from '../business-plan/components/MentorVideoHelper';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    }
  }
} as const;

const itemVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const
    }
  }
} as const;


export default function Hero() {
  const [idea, setIdea] = useState('');
  const router = useRouter();
  
  const [isLoading, setIsLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const toggleRecording = async () => {
    if (recording) {
      mediaRecorderRef.current?.stop();
      setRecording(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        audioChunksRef.current = [];

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = async () => {
          const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
          const formData = new FormData();
          formData.append('file', audioBlob, 'recording.webm');
          
          setIsLoading(true);
          try {
            const transcript = await transcribeAudio(formData);
            setIdea(prev => prev + (prev ? ' ' : '') + transcript);
          } catch (error) {
            console.error('Transcription failed:', error);
            alert("Échec de la transcription audio.");
          } finally {
            setIsLoading(false);
            stream.getTracks().forEach(track => track.stop());
          }
        };

        mediaRecorder.start();
        setRecording(true);
      } catch (error) {
        console.error('Mic access denied:', error);
        alert("L'accès au microphone est requis pour cette fonctionnalité.");
      }
    }
  };

  const handleGetStarted = (e: React.FormEvent) => {
    e.preventDefault();
    sessionStorage.removeItem('wizard_data');
    sessionStorage.removeItem('wizard_step');
    if (idea.trim()) {
      sessionStorage.setItem('business_idea', idea.trim());
    }
    router.push('/business-plan');
  };

  return (
    <section id="accueil" className="relative min-h-screen pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden bg-black">
      {/* Background Video Element */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        >
          <source src="/iWlVr4qV5BuFxjhc6g7QcPK5o.mp4" type="video/mp4" />
        </video>

        {/* Soft vignette/gradient to ensure high contrast/readability */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.85)_80%)] z-[1]" />
        
        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.02] mix-blend-soft-light z-[2]"
          style={{
            backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')",
          }}
        />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container relative z-10 flex flex-col items-center text-center max-w-4xl px-4"
      >
        {/* Announcement Badge */}
        <motion.div 
          variants={itemVariants}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white/80 text-[11px] font-medium tracking-wide mb-8"
        >
          <span>✦</span> Announcig Incubation V2.0
        </motion.div>

        {/* Headline */}
        <motion.h1 
          variants={itemVariants}
          className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white mb-6 font-sans leading-[1.08] max-w-3xl"
        >
          L&apos;IA qui apporte de la <br className="hidden sm:block" />
          <span className="font-serif italic font-normal text-white">clarté</span> à vos projets.
        </motion.h1>

        {/* Subheadline */}
        <motion.p 
          variants={itemVariants}
          className="text-sm sm:text-base md:text-lg text-white/60 max-w-2xl mb-12 leading-relaxed"
        >
          Passez d&apos;une idée floue à une stratégie claire et une landing page fonctionnelle en 3 minutes.
          L&apos;IA génère votre BMC, étudie votre marché et met en ligne votre vision instantanément.
        </motion.p>

        {/* Input Card Container */}
        <motion.form 
          variants={itemVariants}
          onSubmit={handleGetStarted} 
          className="w-full max-w-2xl"
        >
          <div className="relative group/input p-[1.5px] rounded-2xl overflow-hidden transition-all duration-500 bg-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.7)] focus-within:shadow-[0_0_35px_rgba(255,149,0,0.25)] hover:shadow-[0_0_25px_rgba(255,149,0,0.15)]">
            {/* Gradient border layer on hover/focus */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff3b30] via-[#ff9500] via-[#4cd964] to-[#007aff] opacity-0 group-hover/input:opacity-100 focus-within:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            {/* Glow underlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff3b30] via-[#ff9500] via-[#4cd964] to-[#007aff] opacity-0 group-hover/input:opacity-40 focus-within:opacity-40 transition-opacity duration-500 blur-xl pointer-events-none" />

            {/* Inner Content Card */}
            <div className="relative bg-[#0d0d0f]/95 rounded-[15px] p-4 md:p-5 backdrop-blur-xl transition-colors duration-300">
              <textarea
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                className="w-full min-h-24 bg-transparent text-white text-base md:text-lg placeholder-white/20 border-none outline-none resize-none mb-2 focus:ring-0 focus:outline-none"
                placeholder="Décrivez votre idée de projet ici..."
                required
              />

              {/* Actions Row */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <span className="text-[10px] text-white/40 font-medium">Appuyez pour enregistrer vocalement</span>
                
                <div className="flex items-center gap-3">
                  {/* Voice Record Mic Button */}
                  <button
                    type="button"
                    onClick={toggleRecording}
                    className={`p-2 rounded-full transition-all duration-300 cursor-pointer ${
                      recording
                        ? 'bg-red-500 text-white animate-pulse'
                        : 'text-white/40 hover:text-white hover:bg-white/5'
                    }`}
                    title={recording ? "Arrêter l'enregistrement" : "Enregistrer la voix"}
                  >
                    {isLoading && !recording ? (
                      <Loader2 className="w-5 h-5 animate-spin text-white" />
                    ) : (
                      <Mic className="w-5 h-5" />
                    )}
                  </button>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="p-2.5 rounded-full bg-white text-black hover:bg-white/95 hover:scale-105 transition-all duration-300 shadow-md flex items-center justify-center cursor-pointer"
                  >
                    <svg className="w-4 h-4 fill-current rotate-90" viewBox="0 0 24 24">
                      <path d="M12 2L4.5 9.5 6 11l5-5V22h2V6l5 5 1.5-1.5L12 2z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.form>

        {/* Suggestion Examples */}
        <motion.div 
          variants={itemVariants}
          className="mt-6 text-left max-w-2xl w-full px-2 flex flex-col sm:flex-row gap-3 items-start sm:items-center"
        >
          <span className="text-white/40 text-[10px] font-semibold uppercase tracking-widest whitespace-nowrap ml-1 sm:ml-0">Idées :</span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setIdea("Un service de livraison d'ingrédients bio locaux issus des coopératives agricoles pour les habitants d'Agadir.")}
              className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-white/70 hover:bg-white/10 hover:border-white/30 hover:text-white transition-all duration-300 cursor-pointer text-left flex items-center gap-1.5"
            >
              <span>🌱</span> Livraison bio à Agadir
            </button>
            <button
              type="button"
              onClick={() => setIdea("Une plateforme SaaS de gestion de réservations et de fidélisation pour les salons de coiffure et spas à Casablanca.")}
              className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-white/70 hover:bg-white/10 hover:border-white/30 hover:text-white transition-all duration-300 cursor-pointer text-left flex items-center gap-1.5"
            >
              <span>✂️</span> Logiciel SaaS salons
            </button>
            <button
              type="button"
              onClick={() => setIdea("Un espace de coworking éco-responsable avec café culturel et ateliers d'entrepreneuriat au centre de Marrakech.")}
              className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-white/70 hover:bg-white/10 hover:border-white/30 hover:text-white transition-all duration-300 cursor-pointer text-left flex items-center gap-1.5"
            >
              <span>💻</span> Coworking Marrakech
            </button>
          </div>
        </motion.div>

        {/* Trusted by section */}
        {/* <motion.div 
          variants={itemVariants}
          className="mt-24 w-full flex flex-col items-center gap-5"
        >
          <span className="text-[10px] uppercase tracking-widest text-white/30 font-medium">
            Propulsé par les technologies de pointe
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-30 grayscale contrast-200">
            <div className="flex items-center gap-1.5 text-white font-semibold text-xs tracking-wider uppercase font-mono">
              Whisper API
            </div>
            <div className="flex items-center gap-1.5 text-white font-semibold text-xs tracking-wider uppercase font-mono">
              Llama 3.3
            </div>
            <div className="flex items-center gap-1.5 text-white font-bold text-xs tracking-wider uppercase">
              Next.js
            </div>
            <div className="flex items-center gap-1.5 text-white font-bold text-xs tracking-wider uppercase">
              Tailwind CSS
            </div>
            <div className="flex items-center gap-1.5 text-white font-extrabold text-xs tracking-wider uppercase italic">
              Groq Cloud
            </div>
          </div>
        </motion.div> */}
      </motion.div>
      <MentorVideoHelper step={0} />
    </section>
  );
}

