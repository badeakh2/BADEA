import { Link } from 'react-router-dom';

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="Horizon Development Fund — Home">
      <svg width="38" height="38" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill={light ? '#ffffff' : '#0a1626'} fillOpacity={light ? '0.12' : '1'} />
        <path d="M14 42 L32 16 L50 42" fill="none" stroke="#d7a936" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="34" r="6" fill="#279568" />
      </svg>
      <span className="flex flex-col leading-tight">
        <span className={`text-base sm:text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}>
          Horizon
        </span>
        <span className={`text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] ${light ? 'text-gold-300' : 'text-emerald-600'}`}>
          Development Fund
        </span>
      </span>
    </Link>
  );
}
