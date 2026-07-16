import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeading from '../components/common/SectionHeading';
import SearchInput from '../components/common/SearchInput';
import Select from '../components/common/Select';
import FilterBar from '../components/common/FilterBar';
import Pagination from '../components/common/Pagination';
import EmptyState from '../components/common/EmptyState';
import ProjectCard from '../components/cards/ProjectCard';
import ProjectDetailModal from '../components/projects/ProjectDetailModal';
import CountryMap from '../components/projects/CountryMap';
import { useLanguage } from '../context/LanguageContext';
import { projects } from '../data/projects';
import { countries } from '../data/countries';
import type { Project } from '../types';

const PAGE_SIZE = 6;

export default function Projects() {
  const { t, tx } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [sector, setSector] = useState(searchParams.get('sector') ?? 'all');
  const [country, setCountry] = useState(searchParams.get('country') ?? 'all');
  const [status, setStatus] = useState('all');
  const [financingType, setFinancingType] = useState('all');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Project | null>(null);
  const [mapSelected, setMapSelected] = useState<string | null>(country !== 'all' ? country : null);

  const sectorOptions = [
    { value: 'all', label: t('common.allSectors') },
    ...['infrastructure', 'energy', 'water', 'agriculture', 'health', 'education', 'digital', 'private-sector', 'climate'].map((s) => ({
      value: s,
      label: t(`sectorLabels.${s}`),
    })),
  ];

  const statusOptions = [
    { value: 'all', label: t('common.allStatuses') },
    ...['active', 'completed', 'pipeline', 'under-review'].map((s) => ({ value: s, label: t(`status.${s}`) })),
  ];

  const financingTypeOptions = [
    { value: 'all', label: t('common.allTypes') },
    ...['sovereign-loan', 'private-sector', 'line-of-credit', 'trade-finance', 'technical-assistance', 'grant', 'co-financing', 'ppp', 'capacity-building'].map(
      (f) => ({ value: f, label: t(`financingTypeLabels.${f}`) }),
    ),
  ];

  const countryOptions = [
    { value: 'all', label: t('common.allCountries') },
    ...countries.map((c) => ({ value: c.code, label: tx(c.name) })),
  ];

  const filtered = useMemo(() => {
    let result = projects.filter((p) => {
      const matchSearch = tx(p.title).toLowerCase().includes(search.toLowerCase());
      const matchSector = sector === 'all' || p.sector === sector;
      const matchCountry = country === 'all' || p.countryCode === country;
      const matchStatus = status === 'all' || p.status === status;
      const matchFinancing = financingType === 'all' || p.financingType === financingType;
      return matchSearch && matchSector && matchCountry && matchStatus && matchFinancing;
    });
    result = [...result].sort((a, b) =>
      sort === 'newest'
        ? new Date(b.approvalDate).getTime() - new Date(a.approvalDate).getTime()
        : b.financingAmountUSD - a.financingAmountUSD,
    );
    return result;
  }, [search, sector, country, status, financingType, sort, tx]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const hasActiveFilters = sector !== 'all' || country !== 'all' || status !== 'all' || financingType !== 'all' || search !== '';

  const clearFilters = () => {
    setSearch('');
    setSector('all');
    setCountry('all');
    setStatus('all');
    setFinancingType('all');
    setMapSelected(null);
    setSearchParams({});
    setPage(1);
  };

  const onMapSelect = (code: string) => {
    const next = mapSelected === code ? null : code;
    setMapSelected(next);
    setCountry(next ?? 'all');
    setPage(1);
  };

  return (
    <div>
      <section className="bg-navy-950 py-16 text-white">
        <div className="container-page">
          <Breadcrumbs items={[{ label: t('nav.projects') }]} />
          <SectionHeading eyebrow={t('projects.eyebrow')} title={t('projects.title')} body={t('projects.body')} light level="h1" />
        </div>
      </section>

      <section className="container-page py-12">
        <h2 className="mb-4 text-xl font-bold text-navy-900">{t('projects.mapTitle')}</h2>
        <CountryMap projects={filtered} selectedCountry={mapSelected} onSelect={onMapSelect} />
      </section>

      <section className="container-page pb-20">
        <div className="mb-6 flex flex-col gap-4">
          <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder={t('common.searchPlaceholder')} />
          <FilterBar onClear={clearFilters} active={hasActiveFilters}>
            <div className="w-full sm:w-44">
              <Select value={sector} onChange={(v) => { setSector(v); setPage(1); }} options={sectorOptions} ariaLabel={t('common.sector')} />
            </div>
            <div className="w-full sm:w-44">
              <Select
                value={country}
                onChange={(v) => { setCountry(v); setMapSelected(v === 'all' ? null : v); setPage(1); }}
                options={countryOptions}
                ariaLabel={t('common.country')}
              />
            </div>
            <div className="w-full sm:w-44">
              <Select value={status} onChange={(v) => { setStatus(v); setPage(1); }} options={statusOptions} ariaLabel={t('common.status')} />
            </div>
            <div className="w-full sm:w-52">
              <Select
                value={financingType}
                onChange={(v) => { setFinancingType(v); setPage(1); }}
                options={financingTypeOptions}
                ariaLabel={t('common.financingType')}
              />
            </div>
            <div className="w-full sm:w-44 sm:ms-auto">
              <Select
                value={sort}
                onChange={setSort}
                options={[
                  { value: 'newest', label: t('common.newest') },
                  { value: 'financing', label: t('common.highestFinancing') },
                ]}
                ariaLabel={t('common.sortBy')}
              />
            </div>
          </FilterBar>
        </div>

        {paginated.length === 0 ? (
          <EmptyState title={t('common.noResults')} body={t('projects.noProjects')} />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginated.map((project) => (
              <ProjectCard key={project.id} project={project} onView={setSelected} />
            ))}
          </div>
        )}

        <div className="mt-10">
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </div>
      </section>

      <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
