import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { formatDate } from '../../utils/format';
import { newsCategoryLabels } from '../../data/news';
import type { NewsArticle } from '../../types';
import ImageWithFallback from '../common/ImageWithFallback';

export default function NewsCard({ article }: { article: NewsArticle }) {
  const { tx, lang, t } = useLanguage();

  return (
    <Link
      to={`/news/${article.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-shadow hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-800"
    >
      <div className="h-44 w-full overflow-hidden">
        <ImageWithFallback
          src={article.image}
          alt={tx(article.title)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-600">
          <span>{newsCategoryLabels[article.category][lang]}</span>
          <span className="text-navy-300">•</span>
          <span className="text-navy-400">{formatDate(article.date, lang)}</span>
        </div>
        <h3 className="text-lg font-bold leading-snug text-navy-900">{tx(article.title)}</h3>
        <p className="text-sm text-navy-600 line-clamp-2">{tx(article.summary)}</p>
        <span className="mt-auto pt-2 text-sm font-semibold text-navy-800 group-hover:text-emerald-700">{t('common.readMore')} →</span>
      </div>
    </Link>
  );
}
