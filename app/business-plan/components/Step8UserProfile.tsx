'use client';

import { User, Mail, Phone, Sparkles, Check } from 'lucide-react';
import { WizardData } from '../types';
import { isValidMoroccanPhone } from '../constants';

type Step8UserProfileProps = {
  userProfile: WizardData['userProfile'];
  onUpdateProfile: (profile: Partial<NonNullable<WizardData['userProfile']>>) => void;
};

export default function Step8UserProfile({
  userProfile,
  onUpdateProfile,
}: Step8UserProfileProps) {
  const profile = userProfile || {
    fullName: '',
    email: '',
    whatsapp: '',
    status: '',
    referral: '',
    expectation: [],
  };

  const toggleExpectation = (exp: string) => {
    const currentExps = profile.expectation || [];
    const isSelected = currentExps.includes(exp);
    const newExps = isSelected
      ? currentExps.filter((e) => e !== exp)
      : [...currentExps, exp];
    onUpdateProfile({ expectation: newExps });
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      {/* Premium Header HUD */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary-orange/30 bg-primary-orange/5 text-primary-orange text-xs font-semibold uppercase tracking-wider animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Profil & Accompagnement</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
          Parlez-nous de vous
        </h2>
        <p className="text-sm text-text-secondary max-w-xl mx-auto leading-relaxed">
          Permettez aux mentors de notre incubateur de mieux comprendre votre profil pour adapter leur accompagnement.
        </p>
      </div>

      {/* Main Premium Card Wrapper */}
      <div className="group relative bg-zinc-950/40 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl transition-all duration-500 hover:border-primary-orange/30 text-left">
        {/* Accent glow on hover */}
        <div className="absolute -top-12 -left-12 w-36 h-36 bg-primary-orange/5 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        <div className="relative z-10 space-y-6">
          {/* Section 1: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-primary-orange uppercase tracking-widest block border-b border-white/5 pb-2">
              Informations de Contact
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
                  Nom complet *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) => onUpdateProfile({ fullName: e.target.value })}
                    placeholder="Ex : Orange Digital Center"
                    className="w-full h-12 pl-10 pr-4 rounded-xl border border-white/10 bg-white/5 text-white text-sm focus:outline-none focus:border-primary-orange/60 focus:ring-1 focus:ring-primary-orange/60 focus:shadow-[0_0_15px_rgba(255,121,0,0.08)] transition-all duration-300 font-medium"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
                  Adresse e-mail *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => onUpdateProfile({ email: e.target.value })}
                    placeholder="Ex : odc@orange.com"
                    className="w-full h-12 pl-10 pr-4 rounded-xl border border-white/10 bg-white/5 text-white text-sm focus:outline-none focus:border-primary-orange/60 focus:ring-1 focus:ring-primary-orange/60 focus:shadow-[0_0_15px_rgba(255,121,0,0.08)] transition-all duration-300 font-medium"
                  />
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
                Numéro WhatsApp / Téléphone *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={profile.whatsapp}
                  onChange={(e) => onUpdateProfile({ whatsapp: e.target.value })}
                  placeholder="Ex : +212 612 345678"
                  className={`w-full h-12 pl-10 pr-4 rounded-xl border bg-white/5 text-white text-sm focus:outline-none focus:ring-1 transition-all duration-300 font-medium ${
                    profile.whatsapp && !isValidMoroccanPhone(profile.whatsapp)
                      ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/50'
                      : 'border-white/10 focus:border-primary-orange/60 focus:ring-primary-orange/60 focus:shadow-[0_0_15px_rgba(255,121,0,0.08)]'
                  }`}
                />
              </div>
              {profile.whatsapp && !isValidMoroccanPhone(profile.whatsapp) && (
                <p className="text-xs text-red-500 mt-1 font-medium">
                  Veuillez entrer un numéro de téléphone marocain valide (Ex : 0612345678 ou +212 612345678).
                </p>
              )}
            </div>
          </div>

          {/* Section 2: Situation & Referral */}
          <div className="space-y-5 pt-2">
            <h3 className="text-xs font-bold text-primary-orange uppercase tracking-widest block border-b border-white/5 pb-2">
              Profil Professionnel & Découverte
            </h3>

            {/* Status Selector */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
                Quel est votre statut actuel ? *
              </label>
              <div className="flex flex-wrap gap-2.5">
                {['Étudiant', 'Freelance', 'Salarié', 'Sans emploi', 'Entrepreneur'].map((status) => {
                  const isSelected = profile.status === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => onUpdateProfile({ status })}
                      className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? 'border-primary-orange bg-primary-orange/10 text-white shadow-[0_0_12px_rgba(255,121,0,0.15)] font-extrabold'
                          : 'border-white/10 text-gray-400 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04]'
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Referral Selector */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
                Comment avez-vous entendu parler de nous ? *
              </label>
              <div className="flex flex-wrap gap-2.5">
                {['Avito', 'Facebook / Instagram', 'LinkedIn', 'Recherche Google', 'Ami / Collègue', 'Événement de l\'incubateur', 'Autre'].map((ref) => {
                  const isSelected = profile.referral === ref;
                  return (
                    <button
                      key={ref}
                      type="button"
                      onClick={() => onUpdateProfile({ referral: ref })}
                      className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? 'border-primary-orange bg-primary-orange/10 text-white shadow-[0_0_12px_rgba(255,121,0,0.15)] font-extrabold'
                          : 'border-white/10 text-gray-400 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04]'
                      }`}
                    >
                      {ref}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 3: Accompagnement */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-primary-orange uppercase tracking-widest block border-b border-white/5 pb-2">
              Attentes d'Accompagnement
            </h3>

            <div className="space-y-2.5">
              <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
                Quel accompagnement attendez-vous de notre part ? *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {['Mentorat / Accompagnement', 'Financement / Subventions', 'Espace de travail / Incubation', 'Aide juridique / Administrative', 'Mise en réseau / Networking', 'Développement de MVP technique'].map((exp) => {
                  const isSelected = profile.expectation?.includes(exp);
                  return (
                    <button
                      key={exp}
                      type="button"
                      onClick={() => toggleExpectation(exp)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border text-left text-xs font-bold transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? 'border-primary-orange bg-primary-orange/10 text-white shadow-[0_0_12px_rgba(255,121,0,0.15)] font-extrabold'
                          : 'border-white/10 text-gray-400 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04]'
                      }`}
                    >
                      <span>{exp}</span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-primary-orange shrink-0 ml-2" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
