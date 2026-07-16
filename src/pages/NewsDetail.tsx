import { useParams, Link } from 'react-router-dom';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ImageWithFallback from '../components/common/ImageWithFallback';
import NewsCard from '../components/cards/NewsCard';
import { useLanguage } from '../context/LanguageContext';
import { newsArticles, newsCategoryLabels } from '../data/news';
import { formatDate } from '../utils/format';

export default function NewsDetail() {
  const { id } = useParams();
  const { t, tx, lang } = useLanguage();
  const article = newsArticles.find((a) => a.id === id);
  const related = newsArticles.filter((a) => a.id !== id).slice(0, 3);

  if (!article) {
    return (
      <div className="container-page py-24 text-center">
        <p className="text-lg font-semibold text-navy-800">{t('notFound.title')}</p>
        <Link to="/news" className="mt-4 inline-block font-semibold text-emerald-700 hover:underline">
          {t('nav.news')} →
        </Link>
      </div>
    );
  }

  return (
    <article>
      <div className="h-72 w-full overflow-hidden sm:h-96">
        <ImageWithFallback src={article.image} alt={tx(article.title)} className="h-full w-full object-cover" />
      </div>
      <div className="container-page py-12">
        <Breadcrumbs items={[{ label: t('nav.news'), to: '/news' }, { label: tx(article.title) }]} />
        <span className="text-xs font-bold uppercase tracking-wide text-emerald-600">
          {newsCategoryLabels[article.category][lang]} • {formatDate(article.date, lang)}
        </span>
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold text-navy-900 sm:text-4xl">{tx(article.title)}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-navy-700">{tx(article.body)}</p>
      </div>

      <section className="bg-navy-50/60 py-16">
        <div className="container-page">
          <h2 className="mb-6 text-xl font-bold text-navy-900">{t('news.latest')}</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <NewsCard key={a.id} article={a} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
