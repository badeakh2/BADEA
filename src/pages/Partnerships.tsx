import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeading from '../components/common/SectionHeading';
import StatCard from '../components/cards/StatCard';
import Button from '../components/common/Button';
import ImageWithFallback from '../components/common/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';
import { partners, partnerTypeLabels, caseStudies } from '../data/partners';
import { countries } from '../data/countries';

export default function Partnerships() {
  const { t, tx, lang } = useLanguage();

  const grouped = Object.keys(partnerTypeLabels).map((type) => ({
    type,
    label: partnerTypeLabels[type][lang],
    items: partners.filter((p) => p.type === type),
  }));

  return (
    <div>
      <section className="relative bg-navy-950 py-20 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=60"
            alt=""
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-navy-950/75" />
        </div>
        <div className="container-page relative z-10">
          <Breadcrumbs items={[{ label: t('nav.partnerships') }]} />
          <SectionHeading eyebrow={t('partnerships.eyebrow')} title={t('partnerships.title')} body={t('partnerships.body')} light level="h1" />
        </div>
      </section>

      <section className="container-page -mt-10 relative z-10 pb-16">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard value={partners.length * 8} suffix="+" label={t('partnerships.statPartners')} />
          <StatCard value={countries.length} suffix="+" label={t('partnerships.statCountries')} />
          <StatCard value={2.3} decimals={1} prefix="$" suffix="B" label={t('partnerships.statCofinancing')} />
        </div>
      </section>

      <section className="container-page pb-16 sm:pb-24">
        {grouped.map((group) => (
          <div key={group.type} className="mb-10">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-emerald-600">{group.label}</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {group.items.map((p) => (
                <div
                  key={p.id}
                  title={p.name}
                  className="flex h-20 items-center justify-center rounded-xl border border-navy-100 bg-white px-3 text-center text-xs font-bold text-navy-500 shadow-card"
                >
                  {p.initials}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="bg-navy-50/60 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow={t('partnerships.featuredStories')} title={t('partnerships.featuredStories')} />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {caseStudies.map((cs) => (
              <div key={cs.id} className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
                <div className="h-40 w-full overflow-hidden">
                  <ImageWithFallback src={cs.image} alt={tx(cs.title)} className="h-full w-full object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="mb-2 font-bold text-navy-900">{tx(cs.title)}</h3>
                  <p className="text-sm text-navy-600">{tx(cs.summary)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-700 py-16 text-white">
        <div className="container-page flex flex-col items-center gap-5 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">{t('partnerships.ctaTitle')}</h2>
          <p className="max-w-xl text-emerald-100">{t('partnerships.ctaBody')}</p>
          <Button as="link" to="/contact" variant="gold" icon={<ArrowRight size={16} />}>
            {t('partnerships.ctaButton')}
          </Button>
        </div>
      </section>
    </div>
  );
}
