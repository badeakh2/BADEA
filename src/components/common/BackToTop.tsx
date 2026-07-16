import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useScrollPosition } from '../../hooks/useScrollPosition';

export default function BackToTop() {
  const visible = useScrollPosition(480);
  const { t } = useLanguage();

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t('common.backToTop')}
      className="fixed bottom-6 end-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-navy-800 text-white shadow-elevated transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
    >
      <ArrowUp size={20} />
    </button>
  );
}
