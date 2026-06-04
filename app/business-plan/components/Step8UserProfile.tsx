'use client';

import { User, UserRoundPen, ShieldCheck } from 'lucide-react';
import { WizardData } from '../types';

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
    <div className="space-y-6">
      <span className="text-2xl flex items-center justify-center gap-4 font-medium text-text-primary text-center mb-2">
        <User className="w-5 h-5 text-white/40" />
        <UserRoundPen className="w-5 h-5 text-white/40" />
        <ShieldCheck className="w-5 h-5 text-white/40" />
      </span>
      <h2 className="text-2xl font-medium text-text-primary text-center mb-6 font-sans">Parlez-nous de vous</h2>
      <p className="text-sm text-text-secondary text-center mb-8">
        Cela permet aux mentors de notre incubateur de personnaliser leurs retours pour votre projet.
      </p>

      <div className="space-y-6 pb-8 text-left">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Nom complet *</label>
          <input
            type="text"
            value={profile.fullName}
            onChange={(e) => onUpdateProfile({ fullName: e.target.value })}
            placeholder="Ex : Achraf Goumri"
            className="w-full h-12 px-4 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 shadow-sm text-sm placeholder-white/20 transition-all duration-300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Adresse e-mail *</label>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => onUpdateProfile({ email: e.target.value })}
            placeholder="Ex : achraf@exemple.com"
            className="w-full h-12 px-4 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 shadow-sm text-sm placeholder-white/20 transition-all duration-300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Numéro WhatsApp / Téléphone *</label>
          <input
            type="text"
            value={profile.whatsapp}
            onChange={(e) => onUpdateProfile({ whatsapp: e.target.value })}
            placeholder="Ex : +212 612 345678"
            className="w-full h-12 px-4 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 shadow-sm text-sm placeholder-white/20 transition-all duration-300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Quel est votre statut actuel ? *</label>
          <div className="flex flex-wrap gap-2">
            {['Étudiant', 'Freelance', 'Salarié', 'Sans emploi', 'Entrepreneur'].map((status) => {
              const isSelected = profile.status === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => onUpdateProfile({ status })}
                  className={`px-4 py-2 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'border-primary-orange bg-primary-orange/5 text-primary-orange font-semibold shadow-[0_0_8px_rgba(255,121,0,0.1)]'
                      : 'border-white/10 text-text-secondary hover:border-white/20 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Comment avez-vous entendu parler de nous ? *</label>
          <div className="flex flex-wrap gap-2">
            {['Avito', 'Facebook / Instagram', 'LinkedIn', 'Recherche Google', 'Ami / Collègue', 'Événement de l\'incubateur', 'Autre'].map((ref) => {
              const isSelected = profile.referral === ref;
              return (
                <button
                  key={ref}
                  type="button"
                  onClick={() => onUpdateProfile({ referral: ref })}
                  className={`px-4 py-2 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'border-primary-orange bg-primary-orange/5 text-primary-orange font-semibold shadow-[0_0_8px_rgba(255,121,0,0.1)]'
                      : 'border-white/10 text-text-secondary hover:border-white/20 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {ref}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Quel accompagnement attendez-vous de notre part ? (Sélectionnez tout ce qui s'applique)</label>
          <div className="flex flex-wrap gap-2">
            {['Mentorat / Accompagnement', 'Financement / Subventions', 'Espace de travail / Incubation', 'Aide juridique / Administrative', 'Mise en réseau / Networking', 'Développement de MVP technique'].map((exp) => {
              const isSelected = profile.expectation?.includes(exp);
              return (
                <button
                  key={exp}
                  type="button"
                  onClick={() => toggleExpectation(exp)}
                  className={`px-4 py-2 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'border-primary-orange bg-primary-orange/5 text-primary-orange font-semibold shadow-[0_0_8px_rgba(255,121,0,0.1)]'
                      : 'border-white/10 text-text-secondary hover:border-white/20 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {exp}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
