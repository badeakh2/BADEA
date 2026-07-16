import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { inputClasses } from './FormField';
import Button from '../common/Button';

export default function NewsletterForm({ light = false }: { light?: boolean }) {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t('errors.invalidEmail'));
      return;
    }
    if (!consent) {
      setError(t('errors.consentRequired'));
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={`flex items-center gap-2 text-sm font-medium ${light ? 'text-white' : 'text-emerald-700'}`}>
        <CheckCircle2 size={18} />
        {t('newsletter.success')}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3" noValidate>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          {t('newsletter.email')}
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('newsletter.email')}
          className={`${inputClasses} ${light ? 'bg-white/10 border-white/20 text-white placeholder:text-navy-200' : ''}`}
        />
        <Button type="submit" variant={light ? 'gold' : 'secondary'} size="md">
          {t('newsletter.subscribe')}
        </Button>
      </div>
      <label className={`flex items-start gap-2 text-xs ${light ? 'text-navy-200' : 'text-navy-500'}`}>
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
        {t('newsletter.consent')}
      </label>
      {error && (
        <p role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}
    </form>
  );
}
