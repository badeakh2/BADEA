import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';
import { FacebookIcon, XIcon, LinkedInIcon, YouTubeIcon } from '../components/common/SocialIcons';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeading from '../components/common/SectionHeading';
import FormField, { inputClasses } from '../components/forms/FormField';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import { useLanguage } from '../context/LanguageContext';
import { countries } from '../data/countries';

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  country: string;
  category: string;
  subject: string;
  message: string;
  consent: boolean;
}

const initialState: FormState = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  country: '',
  category: 'general',
  subject: '',
  message: '',
  consent: false,
};

export default function Contact() {
  const { t, tx, lang } = useLanguage();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof FormState, value: string | boolean) => setForm((prev) => ({ ...prev, [key]: value }));

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = t('errors.required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = t('errors.invalidEmail');
    if (!form.subject.trim()) next.subject = t('errors.required');
    if (!form.message.trim()) next.message = t('errors.required');
    if (!form.consent) next.consent = t('errors.consentRequired');
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  const inquiryOptions = [
    { value: 'general', label: lang === 'ar' ? 'استفسار عام' : 'General Inquiry' },
    { value: 'partnership', label: lang === 'ar' ? 'شراكة' : 'Partnership' },
    { value: 'media', label: lang === 'ar' ? 'إعلامي' : 'Media' },
    { value: 'procurement', label: t('nav.procurement') },
    { value: 'careers', label: t('nav.careers') },
  ];

  const regionalOffices = [
    { city: lang === 'ar' ? 'نيروبي، كينيا' : 'Nairobi, Kenya', phone: '+254 20 123 4567' },
    { city: lang === 'ar' ? 'داكار، السنغال' : 'Dakar, Senegal', phone: '+221 33 123 4567' },
    { city: lang === 'ar' ? 'عمّان، الأردن' : 'Amman, Jordan', phone: '+962 6 123 4567' },
  ];

  return (
    <div>
      <section className="bg-navy-950 py-16 text-white">
        <div className="container-page">
          <Breadcrumbs items={[{ label: t('nav.contact') }]} />
          <SectionHeading eyebrow={t('contact.eyebrow')} title={t('contact.title')} body={t('contact.body')} light level="h1" />
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3 rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
            <h2 className="mb-6 text-xl font-bold text-navy-900">{t('contact.formTitle')}</h2>
            {submitted ? (
              <div className="flex flex-col items-center gap-3 py-12 text-center">
                <CheckCircle2 className="text-emerald-600" size={48} />
                <p className="text-lg font-bold text-navy-900">{t('contact.successTitle')}</p>
                <p className="max-w-sm text-sm text-navy-600">{t('contact.successBody')}</p>
                <Button onClick={() => { setSubmitted(false); setForm(initialState); }} variant="outline" className="mt-2">
                  {lang === 'ar' ? 'إرسال رسالة أخرى' : 'Send Another Message'}
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <FormField label={t('contact.fullName')} htmlFor="fullName" required error={errors.fullName}>
                  <input id="fullName" className={inputClasses} value={form.fullName} onChange={(e) => update('fullName', e.target.value)} />
                </FormField>
                <FormField label={t('contact.organization')} htmlFor="organization">
                  <input id="organization" className={inputClasses} value={form.organization} onChange={(e) => update('organization', e.target.value)} />
                </FormField>
                <FormField label={t('common.email')} htmlFor="email" required error={errors.email}>
                  <input id="email" type="email" className={inputClasses} value={form.email} onChange={(e) => update('email', e.target.value)} />
                </FormField>
                <FormField label={t('common.phone')} htmlFor="phone">
                  <input id="phone" type="tel" className={inputClasses} value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                </FormField>
                <FormField label={t('contact.country')} htmlFor="country">
                  <Select
                    value={form.country}
                    onChange={(v) => update('country', v)}
                    ariaLabel={t('contact.country')}
                    options={[{ value: '', label: '—' }, ...countries.map((c) => ({ value: c.code, label: tx(c.name) }))]}
                  />
                </FormField>
                <FormField label={t('contact.inquiryCategory')} htmlFor="category">
                  <Select value={form.category} onChange={(v) => update('category', v)} ariaLabel={t('contact.inquiryCategory')} options={inquiryOptions} />
                </FormField>
                <div className="sm:col-span-2">
                  <FormField label={t('contact.subject')} htmlFor="subject" required error={errors.subject}>
                    <input id="subject" className={inputClasses} value={form.subject} onChange={(e) => update('subject', e.target.value)} />
                  </FormField>
                </div>
                <div className="sm:col-span-2">
                  <FormField label={t('contact.message')} htmlFor="message" required error={errors.message}>
                    <textarea id="message" rows={5} className={inputClasses} value={form.message} onChange={(e) => update('message', e.target.value)} />
                  </FormField>
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-start gap-2 text-sm text-navy-600">
                    <input type="checkbox" checked={form.consent} onChange={(e) => update('consent', e.target.checked)} className="mt-1" />
                    {t('contact.consent')}
                  </label>
                  {errors.consent && (
                    <p role="alert" className="mt-1 text-sm text-red-600">
                      {errors.consent}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" disabled={submitting} fullWidth variant="secondary">
                    {submitting ? t('common.submitting') : t('common.submit')}
                  </Button>
                </div>
              </form>
            )}
          </div>

          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="rounded-2xl border border-navy-100 p-6">
              <h3 className="mb-3 flex items-center gap-2 font-bold text-navy-900">
                <MapPin size={18} className="text-emerald-600" /> {t('contact.hq')}
              </h3>
              <p className="text-sm text-navy-600">Horizon Plaza, Nile Corniche, Cairo, Egypt</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-navy-600">
                <Phone size={15} /> <span dir="ltr">+20 2 1234 5678</span>
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-navy-600">
                <Mail size={15} /> info@horizonfund.org
              </p>
              <p className="mt-3 flex items-center gap-2 text-sm text-navy-600">
                <Clock size={15} /> {t('contact.officeHoursValue')}
              </p>
            </div>

            <div className="rounded-2xl border border-navy-100 p-6">
              <h3 className="mb-3 font-bold text-navy-900">{t('contact.regionalOffices')}</h3>
              <ul className="space-y-3">
                {regionalOffices.map((office) => (
                  <li key={office.city} className="text-sm text-navy-600">
                    <p className="font-semibold text-navy-800">{office.city}</p>
                    <p dir="ltr">{office.phone}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-navy-100 bg-navy-50">
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(36,69,106,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(36,69,106,0.3) 1px, transparent 1px)',
                  backgroundSize: '10% 16.6%',
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <MapPin className="text-navy-500" size={32} />
              </div>
            </div>

            <div className="flex items-center gap-3">
              {[FacebookIcon, XIcon, LinkedInIcon, YouTubeIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social media"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-50 text-navy-600 hover:bg-navy-800 hover:text-white"
                >
                  <Icon width={17} height={17} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
