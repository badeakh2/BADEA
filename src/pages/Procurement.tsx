import { useMemo, useState } from 'react';
import { AlertTriangle, Download, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeading from '../components/common/SectionHeading';
import SearchInput from '../components/common/SearchInput';
import Select from '../components/common/Select';
import FilterBar from '../components/common/FilterBar';
import Tabs from '../components/common/Tabs';
import StatusBadge from '../components/common/StatusBadge';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import { useLanguage } from '../context/LanguageContext';
import { procurementNotices } from '../data/procurement';
import { jobVacancies } from '../data/careers';
import { countries } from '../data/countries';
import { formatDate, daysUntil } from '../utils/format';
import type { ProcurementCategory, JobCategory } from '../types';

function NoticeGrid({ items, search, country }: { items: typeof procurementNotices; search: string; country: string }) {
  const { t, tx, lang } = useLanguage();
  const filtered = items.filter((n) => {
    const matchSearch = tx(n.title).toLowerCase().includes(search.toLowerCase()) || n.referenceNumber.toLowerCase().includes(search.toLowerCase());
    const matchCountry = country === 'all' || n.countryCode === country;
    return matchSearch && matchCountry;
  });

  if (filtered.length === 0) return <EmptyState />;

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {filtered.map((n) => {
        const country_ = countries.find((c) => c.code === n.countryCode);
        const days = daysUntil(n.closingDate);
        const soon = n.status === 'open' && days <= 14 && days >= 0;
        return (
          <div key={n.id} className="flex flex-col gap-3 rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
            <div className="flex items-start justify-between gap-2">
              <StatusBadge status={n.status} />
              {soon && (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600">
                  <AlertTriangle size={12} /> {t('procurementPage.closingSoon')}
                </span>
              )}
            </div>
            <p className="text-xs font-semibold text-navy-400">{n.referenceNumber}</p>
            <h3 className="font-bold text-navy-900 leading-snug">{tx(n.title)}</h3>
            <p className="text-sm text-navy-600 line-clamp-2">{tx(n.description)}</p>
            <p className="text-xs text-navy-500">{country_ ? tx(country_.name) : n.countryCode}</p>
            <div className="mt-1 grid grid-cols-2 gap-2 text-xs">
              <div>
                <p className="text-navy-400">{t('common.publishedDate')}</p>
                <p className="font-semibold text-navy-700">{formatDate(n.publishedDate, lang)}</p>
              </div>
              <div>
                <p className="text-navy-400">{t('common.closingDate')}</p>
                <p className="font-semibold text-navy-700">{formatDate(n.closingDate, lang)}</p>
              </div>
            </div>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy-800 px-4 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-800 hover:text-white"
            >
              <Download size={15} /> {t('procurementPage.viewNotice')}
            </a>
          </div>
        );
      })}
    </div>
  );
}

function JobGrid({ items }: { items: typeof jobVacancies }) {
  const { t, tx, lang } = useLanguage();
  if (items.length === 0) return <EmptyState />;
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((job) => (
        <div key={job.id} className="flex flex-col gap-3 rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
          <span className="w-fit rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-600">{tx(job.department)}</span>
          <h3 className="font-bold text-navy-900 leading-snug">{tx(job.title)}</h3>
          <p className="text-sm text-navy-600 line-clamp-2">{tx(job.description)}</p>
          <p className="text-xs text-navy-500">{tx(job.location)}</p>
          <p className="text-xs text-navy-400">
            {t('careersPage.closingDate')}: <span className="font-semibold text-navy-700">{formatDate(job.closingDate, lang)}</span>
          </p>
          <Button as="link" to="/careers" size="sm" variant="outline" icon={<ArrowRight size={14} />} className="mt-1">
            {t('careersPage.applyNow')}
          </Button>
        </div>
      ))}
    </div>
  );
}

export default function Procurement() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('all');

  const byCategory = (cat: ProcurementCategory) => procurementNotices.filter((n) => n.category === cat);
  const byJobCategory = (cat: JobCategory) => jobVacancies.filter((j) => j.category === cat);

  const countryOptions = useMemo(
    () => [{ value: 'all', label: t('common.allCountries') }, ...countries.map((c) => ({ value: c.code, label: c.name.en }))],
    [t],
  );

  const tabs = [
    { id: 'tenders', label: t('procurementPage.tenders'), badge: byCategory('tender').length, content: <NoticeGrid items={byCategory('tender')} search={search} country={country} /> },
    { id: 'consulting', label: t('procurementPage.consulting'), badge: byCategory('consulting').length, content: <NoticeGrid items={byCategory('consulting')} search={search} country={country} /> },
    { id: 'vendor', label: t('procurementPage.vendor'), badge: byCategory('vendor-registration').length, content: <NoticeGrid items={byCategory('vendor-registration')} search={search} country={country} /> },
    { id: 'careers', label: t('procurementPage.careersTab'), badge: byJobCategory('professional').length + byJobCategory('graduate').length, content: <JobGrid items={[...byJobCategory('professional'), ...byJobCategory('graduate')]} /> },
    { id: 'internships', label: t('procurementPage.internships'), badge: byJobCategory('internship').length, content: <JobGrid items={byJobCategory('internship')} /> },
  ];

  return (
    <div>
      <section className="bg-navy-950 py-16 text-white">
        <div className="container-page">
          <Breadcrumbs items={[{ label: t('nav.procurement') }]} />
          <SectionHeading eyebrow={t('procurementPage.eyebrow')} title={t('procurementPage.title')} body={t('procurementPage.body')} light level="h1" />
        </div>
      </section>

      <section className="container-page py-12">
        <div className="mb-6 flex flex-col gap-4">
          <SearchInput value={search} onChange={setSearch} placeholder={t('procurementPage.searchPlaceholder')} />
          <FilterBar onClear={() => { setSearch(''); setCountry('all'); }} active={search !== '' || country !== 'all'}>
            <div className="w-full sm:w-56">
              <Select value={country} onChange={setCountry} options={countryOptions} ariaLabel={t('common.country')} />
            </div>
          </FilterBar>
        </div>

        <Tabs tabs={tabs} />
      </section>
    </div>
  );
}
