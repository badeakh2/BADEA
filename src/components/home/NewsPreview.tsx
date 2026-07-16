import { ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import NewsCard from '../cards/NewsCard';
import { useLanguage } from '../../context/LanguageContext';
import { newsArticles } from '../../data/news';

export default function NewsPreview() {
  const { t } = useLanguage();
  const latest = newsArticles.slice(0, 3);

  return (
    <section className="bg-navy-50/60 py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={t('news.eyebrow')} title={t('news.title')} body={t('news.body')} />
          <Button as="link" to="/news" variant="outline" icon={<ArrowRight size={16} />} className="shrink-0">
            {t('common.viewAll')}
          </Button>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
