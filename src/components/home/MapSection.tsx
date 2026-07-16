import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import CountryMap from '../projects/CountryMap';
import { useLanguage } from '../../context/LanguageContext';
import { projects } from '../../data/projects';
import { countries } from '../../data/countries';
import { formatUSD } from '../../utils/format';

export default function MapSection() {
  const { t, tx, lang } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);
  const country = countries.find((c) => c.code === selected);
  const countryProjects = selected ? projects.filter((p) => p.countryCode === selected) : [];

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow={t('projects.eyebrow')} title={t('projects.mapTitle')} body={t('projects.mapBody')} />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <CountryMap projects={projects} selectedCountry={selected} onSelect={(code) => setSelected(code === selected ? null : code)} />
          </div>
          <div className="lg:col-span-2 rounded-2xl border border-navy-100 bg-navy-50/40 p-6">
            {country ? (
              <div className="flex h-full flex-col gap-4">
                <div>
                  <h3 className="text-xl font-bold text-navy-900">{tx(country.name)}</h3>
                  <p className="text-sm text-navy-500">{tx(country.profile)}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white p-3">
                    <p className="text-xs text-navy-400">{t('countriesPage.approvedProjects')}</p>
                    <p className="text-lg font-bold text-navy-900">{country.approvedProjects}</p>
                  </div>
                  <div className="rounded-xl bg-white p-3">
                    <p className="text-xs text-navy-400">{t('countriesPage.totalFinancing')}</p>
                    <p className="text-lg font-bold text-navy-900">{formatUSD(country.totalFinancingUSD, lang)}</p>
                  </div>
                </div>
                <ul className="flex-1 space-y-2">
                  {countryProjects.slice(0, 3).map((p) => (
                    <li key={p.id} className="rounded-xl bg-white p-3 text-sm font-semibold text-navy-700">
                      {tx(p.title)}
                    </li>
                  ))}
                </ul>
                <Button as="link" to={`/projects?country=${country.code}`} variant="secondary" size="sm" icon={<ArrowRight size={15} />}>
                  {t('projects.projectsIn')} {tx(country.name)}
                </Button>
              </div>
            ) : (
              <div className="flex h-full min-h-[240px] flex-col items-center justify-center text-center text-navy-400">
                <p className="text-sm">{t('projects.selectCountry')}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
