'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 h-[64px] bg-black/40 backdrop-blur-md flex items-center justify-between border-b border-white/5 z-50 transition-all duration-300"
    >
      <div className="container relative flex w-full items-center justify-between">
        {/* Left Side: Logo */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center"
        >
          <Link href="/" className="flex items-center gap-2.5 text-base sm:text-lg font-bold text-white no-underline hover:opacity-90 transition-opacity whitespace-nowrap">
            <img src="/logo.png" alt="Incubateur Logo" className="h-7 w-auto object-contain" />
            <span className="font-sans text-sm sm:text-base tracking-normal text-white">L'Incubateur Express</span>
            <span className="text-primary-orange font-mono text-xs sm:text-sm lowercase">x</span>
            <img src="/Orange_logo.svg" alt="Orange Logo" className="h-5 w-auto rounded-[3px] ml-0.5" />
          </Link>
        </motion.div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {[
            { name: 'Accueil', href: '#accueil' },
            { name: 'Fonctionnalités', href: '#Fonctionnalités' },
            { name: 'Le Parcours', href: '#le-parcours' }
            
          ].map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + idx * 0.1, ease: 'easeOut' }}
            >
              <Link href={item.href} className="text-text-secondary text-sm font-medium transition-colors hover:text-white py-1 relative">
                {item.name}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Right Side: CTA Button */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-3 sm:gap-6"
        >
          <Link 
            href="#contact"
            className="border border-white/15 text-white text-xs sm:text-sm font-medium px-4 py-2 sm:px-5 sm:py-2.5 rounded-full transition-all duration-300 hover:bg-white/10 hover:border-white/30 backdrop-blur-sm flex items-center justify-center whitespace-nowrap bg-white/5"
          >
            Commencer
          </Link>
        </motion.div>
      </div>
    </motion.header>
  );
}


