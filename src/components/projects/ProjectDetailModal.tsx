import { Calendar, Users, Building, Target, TrendingUp } from 'lucide-react';
import Modal from '../common/Modal';
import StatusBadge from '../common/StatusBadge';
import ProgressBar from '../common/ProgressBar';
import ImageWithFallback from '../common/ImageWithFallback';
import { useLanguage } from '../../context/LanguageContext';
import { formatUSD, formatDate, formatNumber } from '../../utils/format';
import { countries } from '../../data/countries';
import type { Project } from '../../types';

export default function ProjectDetailModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { tx, t, lang } = useLanguage();
  const country = project ? countries.find((c) => c.code === project.countryCode) : undefined;

  return (
    <Modal isOpen={!!project} onClose={onClose} title={project ? tx(project.title) : ''} widthClass="max-w-3xl">
      {project && (
        <div className="flex flex-col gap-6">
          <div className="h-56 w-full overflow-hidden rounded-xl">
            <ImageWithFallback src={project.image} alt={tx(project.title)} className="h-full w-full object-cover" />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-600">
              {t(`sectorLabels.${project.sector}`)}
            </span>
            <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-600">
              {t(`financingTypeLabels.${project.financingType}`)}
            </span>
          </div>

          <div>
            <ProgressBar value={project.progress} label={t('common.progress')} />
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-xl bg-navy-50/60 p-4 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold text-navy-400">{t('common.country')}</p>
              <p className="text-sm font-bold text-navy-800">{country ? tx(country.name) : project.countryCode}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-navy-400">{t('common.financingAmount')}</p>
              <p className="text-sm font-bold text-navy-800">{formatUSD(project.financingAmountUSD, lang)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-navy-400">{t('common.beneficiaries')}</p>
              <p className="text-sm font-bold text-navy-800">{formatNumber(project.beneficiaries, lang)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-navy-400">{t('common.approvalDate')}</p>
              <p className="text-sm font-bold text-navy-800">{formatDate(project.approvalDate, lang)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-navy-400">{t('common.startDate')}</p>
              <p className="text-sm font-bold text-navy-800">{formatDate(project.startDate, lang)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-navy-400">{t('common.completionDate')}</p>
              <p className="text-sm font-bold text-navy-800">{formatDate(project.expectedCompletionDate, lang)}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex gap-3">
              <Target className="mt-0.5 shrink-0 text-emerald-600" size={18} aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-navy-900">{t('common.objectives')}</p>
                <p className="text-sm leading-relaxed text-navy-600">{tx(project.objectives)}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <TrendingUp className="mt-0.5 shrink-0 text-emerald-600" size={18} aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-navy-900">{t('common.expectedImpact')}</p>
                <p className="text-sm leading-relaxed text-navy-600">{tx(project.expectedImpact)}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Building className="mt-0.5 shrink-0 text-emerald-600" size={18} aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-navy-900">{t('common.implementingOrg')}</p>
                <p className="text-sm leading-relaxed text-navy-600">{tx(project.implementingOrganization)}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Users className="mt-0.5 shrink-0 text-emerald-600" size={18} aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-navy-900">{t('common.beneficiaries')}</p>
                <p className="text-sm leading-relaxed text-navy-600">{formatNumber(project.beneficiaries, lang)}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Calendar className="mt-0.5 shrink-0 text-emerald-600" size={18} aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-navy-900">{t('common.financingType')}</p>
                <p className="text-sm leading-relaxed text-navy-600">{t(`financingTypeLabels.${project.financingType}`)}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
