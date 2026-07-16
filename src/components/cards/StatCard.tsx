import type { ReactNode } from 'react';
import { useCountUp } from '../../hooks/useCountUp';
import { useLanguage } from '../../context/LanguageContext';

interface StatCardProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  icon?: ReactNode;
  light?: boolean;
}

export default function StatCard({ value, prefix = '', suffix = '', decimals = 0, label, icon, light = false }: StatCardProps) {
  const [count, ref] = useCountUp(value);
  const { lang } = useLanguage();
  const display = count.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`flex flex-col gap-2 rounded-2xl p-6 text-center sm:text-start ${
        light ? 'bg-white/10 backdrop-blur-sm border border-white/15' : 'bg-white border border-navy-100 shadow-card'
      }`}
    >
      {icon && <div className={`mx-auto sm:mx-0 ${light ? 'text-gold-300' : 'text-emerald-600'}`}>{icon}</div>}
      <span className={`text-3xl sm:text-4xl font-extrabold tabular-nums ${light ? 'text-white' : 'text-navy-900'}`}>
        {prefix}
        {display}
        {suffix}
      </span>
      <span className={`text-sm font-medium ${light ? 'text-navy-100' : 'text-navy-500'}`}>{label}</span>
    </div>
  );
}
