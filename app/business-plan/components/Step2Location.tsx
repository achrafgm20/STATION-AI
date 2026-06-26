'use client';

import { MapPin, Globe, DollarSign, RefreshCw } from 'lucide-react';
import { MOROCCO_CITIES } from '../constants';

type Step2LocationProps = {
  location: string;
  onChangeLocation: (value: string) => void;
  onNext: () => void;
  visibleCitiesCount: number;
  onIncrementCities: () => void;
};

export default function Step2Location({
  location,
  onChangeLocation,
  onNext,
  visibleCitiesCount,
  onIncrementCities,
}: Step2LocationProps) {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex justify-center gap-4 text-white/40 mb-6">
        <MapPin className="w-5 h-5" />
        <Globe className="w-5 h-5" />
        <DollarSign className="w-5 h-5" />
      </div>
      <div className="flex items-center justify-center gap-2 mb-8">
        <h2 className="text-3xl font-medium text-text-primary text-center">
          Où est située votre entreprise ?
        </h2>
      </div>
      <div className="relative mb-6">
        <input
          type="text"
          value={location}
          onChange={(e) => onChangeLocation(e.target.value)}
          placeholder="Ex : Agadir, Maroc"
          className="w-full h-14 px-6 rounded-full border border-white/10 bg-white/5 text-white text-base shadow-sm focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 placeholder-white/20 transition-all duration-300"
          onKeyDown={(e) => e.key === 'Enter' && onNext()}
          onMouseEnter={() => {
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new CustomEvent('highlight-mentor-video'));
            }
          }}
          autoFocus
        />
      </div>

      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-text-secondary font-medium">Villes du Maroc</span>
        <button
          type="button"
          onClick={onIncrementCities}
          disabled={visibleCitiesCount >= MOROCCO_CITIES.length}
          className={`text-sm flex items-center gap-1 bg-white/5 px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
            visibleCitiesCount >= MOROCCO_CITIES.length
              ? 'text-white/20 opacity-50 cursor-not-allowed'
              : 'text-text-secondary hover:bg-white/10'
          }`}
        >
          <RefreshCw className="w-3.5 h-3.5" /> Plus
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        {MOROCCO_CITIES.slice(0, visibleCitiesCount).map((city, i) => (
          <button
            key={`city-${i}`}
            type="button"
            onClick={() => onChangeLocation(city)}
            className={`px-4 py-2 rounded-md border text-sm transition-all cursor-pointer ${
              location === city
                ? 'border-primary-orange bg-primary-orange/5 text-primary-orange font-medium shadow-[0_0_12px_rgba(255,121,0,0.1)]'
                : 'border-white/10 text-text-secondary hover:border-white/20 hover:bg-white/5'
            }`}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}
