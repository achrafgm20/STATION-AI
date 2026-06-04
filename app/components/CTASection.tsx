'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CTASection() {
  const scrollToInput = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const textarea = document.querySelector('textarea');
    if (textarea) textarea.focus();
  };

  return (
    <section className="relative w-full h-[240px] md:h-[280px] overflow-hidden flex flex-col items-center justify-center bg-black border-y border-white/5">
      {/* Background Ribbon Video */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-100"
        >
          <source src="/j9ikamCpeUjzKj02RjLij5mfhRw.mp4" type="video/mp4" />
        </video>
        {/* Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 z-[1]" />
        <div className="absolute inset-0 bg-black/10 z-[1]" />
      </div>

      {/* Foreground Content */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="container relative z-10 flex flex-col items-center text-center px-4"
      >
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-6 font-sans">
          Prêt à tout <span className="font-serif italic font-normal text-white">automatiser</span> ?
        </h2>

        {/* Buttons */}
        <div className="flex flex-row gap-4 items-center justify-center">
          <Link
            href="#accueil"
            onClick={scrollToInput}
            className="bg-white text-black text-xs sm:text-sm font-semibold px-6 py-2 rounded-full transition-all duration-300 hover:bg-white/90 hover:scale-[1.03] flex items-center justify-center cursor-pointer shadow-md"
          >
            Commencer
          </Link>
          <Link
            href="#le-parcours"
            className="bg-white/5 border border-white/10 text-white text-xs sm:text-sm font-medium px-6 py-2 rounded-full transition-all duration-300 hover:bg-white/10 hover:border-white/20 flex items-center justify-center cursor-pointer backdrop-blur-sm"
          >
            En savoir plus
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

