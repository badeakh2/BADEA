import { useLanguage } from '../../context/LanguageContext';
import { partners } from '../../data/partners';

export default function PartnersStrip() {
  const { t } = useLanguage();
  const loop = [...partners, ...partners];

  return (
    <section className="border-y border-navy-100 bg-white py-14">
      <div className="container-page mb-6">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-navy-400">{t('partnerships.eyebrow')}</p>
      </div>
      <div className="no-scrollbar overflow-hidden">
        <div className="flex w-max animate-marquee gap-10">
          {loop.map((partner, i) => (
            <div
              key={`${partner.id}-${i}`}
              className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border border-navy-100 bg-navy-50/50 px-4 text-sm font-bold text-navy-400"
            >
              {partner.initials}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
