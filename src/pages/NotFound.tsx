import { ArrowRight } from 'lucide-react';
import Button from '../components/common/Button';
import { useLanguage } from '../context/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-4 py-24 text-center">
      <span className="text-7xl font-extrabold text-navy-100">404</span>
      <h1 className="text-2xl font-bold text-navy-900">{t('notFound.title')}</h1>
      <p className="max-w-sm text-navy-600">{t('notFound.body')}</p>
      <Button as="link" to="/" variant="secondary" icon={<ArrowRight size={16} />}>
        {t('notFound.cta')}
      </Button>
    </div>
  );
}
