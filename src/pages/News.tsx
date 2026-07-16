import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeading from '../components/common/SectionHeading';
import SearchInput from '../components/common/SearchInput';
import Select from '../components/common/Select';
import FilterBar from '../components/common/FilterBar';
import EmptyState from '../components/common/EmptyState';
import NewsCard from '../components/cards/NewsCard';
import ImageWithFallback from '../components/common/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';
import { newsArticles, newsCategoryLabels, events } from '../data/news';
import { formatDate } from '../utils/format';

export default function News() {
  const { t, tx, lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const [featured, ...rest] = newsArticles;

  const filtered = useMemo(() => {
    return rest.filter((a) => {
      const matchSearch = tx(a.title).toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'all' || a.category === category;
      return matchSearch && matchCategory;
    });
  }, [rest, search, category, tx]);

  return (
    <div>
      <section className="bg-navy-950 py-16 text-white">
        <div className="container-page">
          <Breadcrumbs items={[{ label: t('nav.news') }]} />
          <SectionHeading eyebrow={t('news.eyebrow')} title={t('news.title')} body={t('news.body')} light level="h1" />
        </div>
      </section>

      <section className="container-page py-12">
        <span className="mb-3 inline-block text-xs font-bold uppercase tracking-wide text-emerald-600">{t('news.featured')}</span>
        <Link
          to={`/news/${featured.id}`}
          className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-shadow hover:shadow-elevated lg:grid-cols-2"
        >
          <div className="h-64 w-full overflow-hidden lg:h-full">
            <ImageWithFallback src={featured.image} alt={tx(featured.title)} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-center gap-3 p-8">
            <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
              {newsCategoryLabels[featured.category][lang]} • {formatDate(featured.date, lang)}
            </span>
            <h2 className="text-2xl font-bold text-navy-900">{tx(featured.title)}</h2>
            <p className="text-navy-600">{tx(featured.summary)}</p>
            <span className="font-semibold text-navy-800 group-hover:text-emerald-700">{t('common.readMore')} →</span>
          </div>
        </Link>
      </section>

      <section className="container-page pb-8">
        <h3 className="mb-4 text-xl font-bold text-navy-900">{t('news.latest')}</h3>
        <div className="mb-6 flex flex-col gap-4">
          <SearchInput value={search} onChange={setSearch} placeholder={t('news.searchPlaceholder')} />
          <FilterBar onClear={() => { setSearch(''); setCategory('all'); }} active={search !== '' || category !== 'all'}>
            <div className="w-full sm:w-56">
              <Select
                value={category}
                onChange={setCategory}
                ariaLabel={t('common.filter')}
                options={[
                  { value: 'all', label: t('common.allCategories') },
                  ...Object.entries(newsCategoryLabels).map(([key, val]) => ({ value: key, label: val[lang] })),
                ]}
              />
            </div>
          </FilterBar>
        </div>
        {filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => (
              <NewsCard key={a.id} article={a} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-navy-50/60 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow={t('news.upcomingEvents')} title={t('news.upcomingEvents')} />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {events.map((event) => (
              <div key={event.id} className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
                <div className="h-40 w-full overflow-hidden">
                  <ImageWithFallback src={event.image} alt={tx(event.title)} className="h-full w-full object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="mb-2 font-bold text-navy-900">{tx(event.title)}</h3>
                  <p className="mb-1 flex items-center gap-1.5 text-sm text-navy-500">
                    <Calendar size={14} /> {formatDate(event.date, lang)}
                  </p>
                  <p className="mb-2 flex items-center gap-1.5 text-sm text-navy-500">
                    <MapPin size={14} /> {tx(event.location)}
                  </p>
                  <p className="text-sm text-navy-600">{tx(event.description)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
