import * as Icons from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import { useLanguage } from '../../context/LanguageContext';
import { sectors } from '../../data/sectors';

export default function StrategicPrioritiesPreview() {
  const { t, lang } = useLanguage();

  return (
    <section className="bg-navy-900 py-20 sm:py-28 text-white">
      <div className="container-page">
        <SectionHeading eyebrow={t('priorities.eyebrow')} title={t('priorities.title')} body={t('priorities.body')} light />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[sector.icon] ?? Icons.Circle;
            return (
              <Link
                key={sector.id}
                to={`/projects?sector=${sector.id}`}
                id={sector.id}
                className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
              >
                <Icon className="text-gold-300" size={28} aria-hidden="true" />
                <h3 className="text-lg font-bold">{sector.name[lang]}</h3>
                <p className="text-sm text-navy-200">{sector.description[lang]}</p>
                <p className="text-sm font-semibold text-emerald-300">{sector.stat[lang]}</p>
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                  {t('priorities.relatedProjects')} <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-10">
          <Button as="link" to="/what-we-do" variant="gold" icon={<ArrowRight size={16} />}>
            {t('common.viewAll')}
          </Button>
        </div>
      </div>
    </section>
  );
}
