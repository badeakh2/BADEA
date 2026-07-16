import { SearchX } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function EmptyState({ title, body }: { title?: string; body?: string }) {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-navy-200 bg-navy-50/40 px-6 py-16 text-center">
      <SearchX className="text-navy-300" size={40} aria-hidden="true" />
      <p className="text-lg font-semibold text-navy-800">{title ?? t('common.noResults')}</p>
      <p className="text-sm text-navy-500">{body ?? t('common.noResultsDesc')}</p>
    </div>
  );
}
