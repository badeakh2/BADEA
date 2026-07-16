import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function FilterBar({ children, onClear, active }: { children: ReactNode; onClear?: () => void; active?: boolean }) {
  const { t } = useLanguage();
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-navy-100 bg-white p-4 shadow-card">
      {children}
      {onClear && active && (
        <button
          onClick={onClear}
          className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-navy-500 hover:bg-navy-50 hover:text-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-800"
        >
          <X size={14} />
          {t('common.clearFilters')}
        </button>
      )}
    </div>
  );
}
