import { useMemo, useState } from 'react';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeading from '../components/common/SectionHeading';
import SearchInput from '../components/common/SearchInput';
import Select from '../components/common/Select';
import FilterBar from '../components/common/FilterBar';
import EmptyState from '../components/common/EmptyState';
import CountryCard from '../components/cards/CountryCard';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import { useLanguage } from '../context/LanguageContext';
import { countries, regionLabels } from '../data/countries';
import { formatUSD } from '../utils/format';
import type { Country } from '../types';
import { ArrowRight } from 'lucide-react';

export default function Countries() {
  const { t, tx, lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('all');
  const [selected, setSelected] = useState<Country | null>(null);

  const filtered = useMemo(() => {
    return countries.filter((c) => {
      const matchSearch = tx(c.name).toLowerCase().includes(search.toLowerCase());
      const matchRegion = region === 'all' || c.region === region;
      return matchSearch && matchRegion;
    });
  }, [search, region, tx]);

  return (
    <div>
      <section className="bg-navy-950 py-16 text-white">
        <div className="container-page">
          <Breadcrumbs items={[{ label: t('nav.countries') }]} />
          <SectionHeading eyebrow={t('countriesPage.eyebrow')} title={t('countriesPage.title')} body={t('countriesPage.body')} light level="h1" />
        </div>
      </section>

      <section className="container-page py-12 sm:py-16">
        <div className="mb-6 flex flex-col gap-4">
          <SearchInput value={search} onChange={setSearch} placeholder={t('countriesPage.searchPlaceholder')} />
          <FilterBar onClear={() => { setSearch(''); setRegion('all'); }} active={search !== '' || region !== 'all'}>
            <div className="w-full sm:w-56">
              <Select
                value={region}
                onChange={setRegion}
                ariaLabel={t('common.region')}
                options={[
                  { value: 'all', label: t('common.allRegions') },
                  ...Object.entries(regionLabels).map(([key, val]) => ({ value: key, label: val[lang] })),
                ]}
              />
            </div>
          </FilterBar>
        </div>

        {filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => (
              <CountryCard key={c.code} country={c} onView={setSelected} />
            ))}
          </div>
        )}
      </section>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected ? tx(selected.name) : ''} widthClass="max-w-xl">
        {selected && (
          <div className="flex flex-col gap-5">
            <p className="text-sm leading-relaxed text-navy-600">{tx(selected.profile)}</p>
            <div className="grid grid-cols-2 gap-4 rounded-xl bg-navy-50/60 p-4">
              <div>
                <p className="text-xs font-semibold text-navy-400">{t('countriesPage.memberSince')}</p>
                <p className="text-sm font-bold text-navy-800">{selected.memberSince}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-navy-400">{t('countriesPage.capital')}</p>
                <p className="text-sm font-bold text-navy-800">{tx(selected.capital)}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-navy-400">{t('countriesPage.approvedProjects')}</p>
                <p className="text-sm font-bold text-navy-800">{selected.approvedProjects}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-navy-400">{t('countriesPage.totalFinancing')}</p>
                <p className="text-sm font-bold text-navy-800">{formatUSD(selected.totalFinancingUSD, lang)}</p>
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold text-navy-400">{t('countriesPage.primarySectors')}</p>
              <div className="flex flex-wrap gap-2">
                {selected.primarySectors.map((s) => (
                  <span key={s} className="rounded-full bg-navy-50 px-3 py-1 text-xs font-medium text-navy-600">
                    {t(`sectorLabels.${s}`)}
                  </span>
                ))}
              </div>
            </div>
            <Button as="link" to={`/projects?country=${selected.code}`} variant="secondary" icon={<ArrowRight size={16} />}>
              {t('countriesPage.viewProjects')}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
