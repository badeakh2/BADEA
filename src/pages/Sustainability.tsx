import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { FileText } from 'lucide-react';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeading from '../components/common/SectionHeading';
import ChartCard from '../components/charts/ChartCard';
import ImageWithFallback from '../components/common/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';
import { esgIndicators, climateFinancingTrend, sdgGoals, sustainabilityCaseStudies } from '../data/sustainability';
import { publications } from '../data/publications';

export default function Sustainability() {
  const { t, tx, lang } = useLanguage();
  const esgDocs = publications.filter((p) => p.category === 'esg-document' || p.category === 'policy');

  return (
    <div>
      <section className="relative bg-navy-950 py-20 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500259571355-332da5cb07aa?auto=format&fit=crop&w=2000&q=60"
            alt=""
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-navy-950/70" />
        </div>
        <div className="container-page relative z-10">
          <Breadcrumbs items={[{ label: t('nav.sustainability') }]} />
          <SectionHeading eyebrow={t('sustainability.eyebrow')} title={t('sustainability.title')} body={t('sustainability.body')} light level="h1" />
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <SectionHeading eyebrow={t('sustainability.indicators')} title={t('sustainability.indicators')} />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {esgIndicators.map((ind) => (
            <div key={ind.id} className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
              <p className="mb-3 text-sm font-semibold text-navy-700">{ind.labelKey[lang]}</p>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-extrabold text-navy-900">
                  {ind.value}
                  {ind.unit}
                </span>
                <span className="text-xs text-navy-400">
                  {t('sustainability.target')}: {ind.target}
                  {ind.unit}
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-navy-100">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${(ind.value / ind.target) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy-50/60 py-16 sm:py-24">
        <div className="container-page">
          <ChartCard title={t('sustainability.climateChart')}>
            <ResponsiveContainer width="100%" height={300} minWidth={320}>
              <AreaChart data={climateFinancingTrend} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="climateGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#279568" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#279568" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} stroke="#7f9dc0" />
                <YAxis tick={{ fontSize: 12 }} stroke="#7f9dc0" />
                <Tooltip formatter={(v) => `$${v}M`} contentStyle={{ borderRadius: 12, border: '1px solid #d6e0ec' }} />
                <Area type="monotone" dataKey="amount" stroke="#1c7854" strokeWidth={2.5} fill="url(#climateGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <SectionHeading eyebrow={t('sustainability.sdgTitle')} title={t('sustainability.sdgTitle')} />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {sdgGoals.map((goal) => (
            <div key={goal.id} className="flex flex-col gap-2 rounded-2xl p-5 text-white shadow-card" style={{ backgroundColor: goal.color }}>
              <span className="text-xs font-bold opacity-80">SDG {goal.id}</span>
              <span className="font-bold leading-snug">{goal.name[lang]}</span>
              <span className="mt-auto text-xs opacity-90">{goal.relatedProjects} {lang === 'ar' ? 'مشروعاً' : 'projects'}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy-50/60 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow={t('sustainability.caseStudies')} title={t('sustainability.caseStudies')} />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {sustainabilityCaseStudies.map((cs) => (
              <div key={cs.id} className="flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card sm:flex-row">
                <div className="h-44 w-full overflow-hidden sm:h-auto sm:w-56 shrink-0">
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

      <section className="container-page py-16 sm:py-24">
        <SectionHeading eyebrow={t('sustainability.policies')} title={t('sustainability.policies')} />
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {esgDocs.map((doc) => (
            <a
              key={doc.id}
              href="#"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-3 rounded-xl border border-navy-100 bg-white p-4 shadow-card hover:shadow-elevated"
            >
              <FileText className="text-emerald-600" size={22} aria-hidden="true" />
              <span className="text-sm font-semibold text-navy-800">{tx(doc.title)}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
