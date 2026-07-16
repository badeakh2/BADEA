import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeading from '../components/common/SectionHeading';
import FinancingCard from '../components/cards/FinancingCard';
import { useLanguage } from '../context/LanguageContext';
import { sectors, womenYouthStat, regionalIntegrationStat } from '../data/sectors';
import { financingInstruments } from '../data/financingInstruments';

export default function WhatWeDo() {
  const { t, lang } = useLanguage();
  const allPriorities: { id: string; name: typeof sectors[number]['name']; description: typeof sectors[number]['description']; stat: typeof sectors[number]['stat']; icon: string }[] = [
    ...sectors,
    ...[womenYouthStat, regionalIntegrationStat].map((s, i) => ({ ...s, id: `extra-${i}` })),
  ];

  return (
    <div>
      <section className="relative bg-navy-950 py-20 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=2000&q=60"
            alt=""
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-navy-950/70" />
        </div>
        <div className="container-page relative z-10">
          <Breadcrumbs items={[{ label: t('nav.whatWeDo') }]} />
          <h1 className="max-w-2xl text-4xl font-extrabold sm:text-5xl">{t('priorities.title')}</h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-100">{t('priorities.body')}</p>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <SectionHeading eyebrow={t('priorities.eyebrow')} title={t('priorities.title')} body={t('priorities.body')} />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {allPriorities.map((sector) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[sector.icon] ?? Icons.Circle;
            return (
              <div key={sector.id} id={sector.id} className="scroll-mt-28 flex flex-col gap-3 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy-900">{sector.name[lang]}</h3>
                <p className="text-sm text-navy-600">{sector.description[lang]}</p>
                <p className="text-sm font-semibold text-emerald-700">{sector.stat[lang]}</p>
                <Link
                  to={sector.id.toString().startsWith('extra') ? '/projects' : `/projects?sector=${sector.id}`}
                  className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-navy-800 hover:text-emerald-700"
                >
                  {t('priorities.relatedProjects')} <ArrowRight size={14} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-navy-50/60 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow={t('financing.eyebrow')} title={t('financing.title')} body={t('financing.body')} />
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {financingInstruments.map((instrument) => (
              <div key={instrument.id} id={`financing-${instrument.id}`} className="scroll-mt-28">
                <FinancingCard instrument={instrument} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
