import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Star, Download } from 'lucide-react';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeading from '../components/common/SectionHeading';
import SearchInput from '../components/common/SearchInput';
import Select from '../components/common/Select';
import FilterBar from '../components/common/FilterBar';
import EmptyState from '../components/common/EmptyState';
import PublicationCard from '../components/cards/PublicationCard';
import { useLanguage } from '../context/LanguageContext';
import { publications, publicationCategoryLabels } from '../data/publications';

export default function KnowledgeCenter() {
  const { t, tx, lang } = useLanguage();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') ?? 'all');
  const [year, setYear] = useState('all');
  const [language, setLanguage] = useState('all');

  const years = Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a);
  const featured = publications.find((p) => p.featured);

  const filtered = useMemo(() => {
    return publications.filter((p) => {
      const matchSearch = tx(p.title).toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'all' || p.category === category;
      const matchYear = year === 'all' || p.year === Number(year);
      const matchLang = language === 'all' || p.language === language || p.language === 'both';
      return matchSearch && matchCategory && matchYear && matchLang;
    });
  }, [search, category, year, language, tx]);

  const hasActiveFilters = search !== '' || category !== 'all' || year !== 'all' || language !== 'all';

  return (
    <div>
      <section className="bg-navy-950 py-16 text-white">
        <div className="container-page">
          <Breadcrumbs items={[{ label: t('nav.knowledge') }]} />
          <SectionHeading eyebrow={t('knowledge.eyebrow')} title={t('knowledge.title')} body={t('knowledge.body')} light level="h1" />
        </div>
      </section>

      {featured && (
        <section className="container-page -mt-8 relative z-10 pb-8">
          <div className="flex flex-col gap-4 rounded-2xl border border-gold-200 bg-white p-6 shadow-elevated sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
              <Star size={26} fill="currentColor" />
            </div>
            <div className="flex-1">
              <span className="text-xs font-bold uppercase tracking-wide text-gold-600">{t('knowledge.featured')}</span>
              <h3 className="text-lg font-bold text-navy-900">{tx(featured.title)}</h3>
              <p className="text-sm text-navy-600">{tx(featured.summary)}</p>
            </div>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-700"
            >
              <Download size={16} />
              {t('common.download')}
            </a>
          </div>
        </section>
      )}

      <section className="container-page pb-20 pt-8">
        <div className="mb-6 flex flex-col gap-4">
          <SearchInput value={search} onChange={setSearch} placeholder={t('knowledge.searchPlaceholder')} />
          <FilterBar onClear={() => { setSearch(''); setCategory('all'); setYear('all'); setLanguage('all'); }} active={hasActiveFilters}>
            <div className="w-full sm:w-56">
              <Select
                value={category}
                onChange={setCategory}
                ariaLabel={t('common.filter')}
                options={[
                  { value: 'all', label: t('common.allCategories') },
                  ...Object.entries(publicationCategoryLabels).map(([key, val]) => ({ value: key, label: val[lang] })),
                ]}
              />
            </div>
            <div className="w-full sm:w-36">
              <Select
                value={year}
                onChange={setYear}
                ariaLabel={t('common.year')}
                options={[{ value: 'all', label: t('common.allYears') }, ...years.map((y) => ({ value: String(y), label: String(y) }))]}
              />
            </div>
            <div className="w-full sm:w-40">
              <Select
                value={language}
                onChange={setLanguage}
                ariaLabel={t('knowledge.language')}
                options={[
                  { value: 'all', label: t('common.allLanguages') },
                  { value: 'en', label: 'English' },
                  { value: 'ar', label: 'العربية' },
                ]}
              />
            </div>
          </FilterBar>
        </div>

        {filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <PublicationCard key={p.id} publication={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
