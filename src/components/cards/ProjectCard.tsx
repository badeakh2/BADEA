import { MapPin } from 'lucide-react';
import type { Project } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { formatUSD } from '../../utils/format';
import { countries } from '../../data/countries';
import StatusBadge from '../common/StatusBadge';
import ProgressBar from '../common/ProgressBar';
import Button from '../common/Button';
import ImageWithFallback from '../common/ImageWithFallback';

export default function ProjectCard({ project, onView }: { project: Project; onView: (project: Project) => void }) {
  const { tx, t, lang } = useLanguage();
  const country = countries.find((c) => c.code === project.countryCode);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-shadow hover:shadow-elevated">
      <div className="relative h-48 w-full overflow-hidden">
        <ImageWithFallback
          src={project.image}
          alt={tx(project.title)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute start-3 top-3">
          <StatusBadge status={project.status} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-600">
          <MapPin size={13} aria-hidden="true" />
          {country ? tx(country.name) : project.countryCode}
          <span className="text-navy-300">•</span>
          {t(`sectorLabels.${project.sector}`)}
        </div>
        <h3 className="text-lg font-bold leading-snug text-navy-900">{tx(project.title)}</h3>
        <p className="text-sm leading-relaxed text-navy-600 line-clamp-2">{tx(project.summary)}</p>
        <div className="mt-1 text-lg font-extrabold text-navy-800">{formatUSD(project.financingAmountUSD, lang)}</div>
        <ProgressBar value={project.progress} label={t('common.progress')} />
        <Button variant="outline" size="sm" className="mt-2" onClick={() => onView(project)}>
          {t('common.viewProject')}
        </Button>
      </div>
    </div>
  );
}
