import { useLanguage } from '../../context/LanguageContext';
import { countries } from '../../data/countries';
import type { Project } from '../../types';

interface CountryMapProps {
  projects: Project[];
  selectedCountry: string | null;
  onSelect: (code: string) => void;
}

export default function CountryMap({ projects, selectedCountry, onSelect }: CountryMapProps) {
  const { tx } = useLanguage();

  const countProjectsFor = (code: string) => projects.filter((p) => p.countryCode === code).length;
  const activeCountryCodes = new Set(projects.map((p) => p.countryCode));

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-navy-100 bg-gradient-to-br from-navy-800 via-navy-700 to-emerald-800">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '5% 6.66%',
        }}
        aria-hidden="true"
      />
      {countries.map((country) => {
        const count = countProjectsFor(country.code);
        const isActive = activeCountryCodes.has(country.code);
        const isSelected = selectedCountry === country.code;
        return (
          <button
            key={country.code}
            onClick={() => onSelect(country.code)}
            aria-pressed={isSelected}
            aria-label={`${tx(country.name)}${count ? ` — ${count}` : ''}`}
            style={{ left: `${country.x}%`, top: `${country.y}%` }}
            className={`group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none ${!isActive ? 'opacity-40' : ''}`}
          >
            <span
              className={`flex items-center justify-center rounded-full border-2 font-bold transition-all duration-200 ${
                isSelected
                  ? 'h-9 w-9 border-gold-300 bg-gold-400 text-navy-900 text-xs shadow-elevated'
                  : 'h-6 w-6 border-white/70 bg-emerald-500/90 text-[10px] text-white hover:h-8 hover:w-8'
              }`}
            >
              {count || ''}
            </span>
            <span className="pointer-events-none absolute start-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-navy-950 px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-elevated transition-opacity group-hover:opacity-100">
              {tx(country.name)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
