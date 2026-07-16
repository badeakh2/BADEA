import { Mail } from 'lucide-react';
import NewsletterForm from '../forms/NewsletterForm';
import { useLanguage } from '../../context/LanguageContext';

export default function NewsletterBanner() {
  const { t } = useLanguage();

  return (
    <section className="bg-emerald-700 py-16 text-white">
      <div className="container-page flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-start">
        <div className="flex items-center gap-4">
          <Mail size={36} className="hidden shrink-0 text-emerald-200 sm:block" aria-hidden="true" />
          <div>
            <h2 className="text-2xl font-bold">{t('newsletter.title')}</h2>
            <p className="mt-1 max-w-md text-emerald-100">{t('newsletter.body')}</p>
          </div>
        </div>
        <div className="w-full max-w-md">
          <NewsletterForm light />
        </div>
      </div>
    </section>
  );
}
