'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

// const LogoIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
//     <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
//     <path d="M12 3V21M3 12H21" stroke="currentColor" strokeWidth="1" strokeDasharray="1.5 1.5" className="opacity-40" />
//     <path d="M12 7.5L14.5 12L12 16.5L9.5 12L12 7.5Z" fill="currentColor" />
//   </svg>
// );

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-black border-t border-white/5 py-12 md:py-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto px-4 flex flex-col gap-10 md:gap-14"
      >
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo Column */}
          <div className="md:col-span-2 flex flex-col gap-4 text-left">
            <Link href="/" onClick={scrollToTop} className="flex items-center gap-2.5 text-base font-bold text-white no-underline whitespace-nowrap">
              <img src="/Orange_logo.svg" alt="Orange Logo" className="h-8 w-auto rounded-[3px]" />
              <span className="font-sans text-sm tracking-normal text-white">Orange Digital Center</span>
            </Link>
            <p className="text-xs text-white/40 max-w-sm leading-relaxed">
              Le Studio Entrepreneur augmenté par l'intelligence artificielle. Créez des stratégies claires et lancez des sites vitrines instantanément.
            </p>
            <div className="flex items-center gap-3 mt-2">
              <a
                href="https://web.facebook.com/OrangeDigitalCenter/?_rdc=1&_rdr#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/45 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation links */}
          <div className="flex flex-col gap-3 text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/50">Produit</span>
            <Link href="#accueil" className="text-xs text-white/40 hover:text-white transition-colors">Accueil</Link>
            <Link href="#le-parcours" className="text-xs text-white/40 hover:text-white transition-colors">Le Parcours</Link>
            <Link href="#accueil" onClick={scrollToTop} className="text-xs text-white/40 hover:text-white transition-colors">Commencer</Link>
          </div>

          {/* Legal Links */}
          <div className="flex flex-col gap-3 text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/50">Légal</span>
            <Link href="#" className="text-xs text-white/40 hover:text-white transition-colors">Mentions Légales</Link>
            <Link href="#" className="text-xs text-white/40 hover:text-white transition-colors">CGU & Conditions</Link>
            <Link href="#" className="text-xs text-white/40 hover:text-white transition-colors">Confidentialité</Link>
          </div>

        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-white/5" />

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left">
          <span className="text-[10px] text-white/30">
            © 2026 L'Incubateur Express. Tous droits réservés.
          </span>
          <span className="text-[10px] text-white/20">
            Conçu pour les entrepreneurs modernes.
          </span>
        </div>

      </motion.div>
    </footer>
  );
}

