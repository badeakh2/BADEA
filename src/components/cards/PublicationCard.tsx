import { FileText, Download, Star } from 'lucide-react';
import type { Publication } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { publicationCategoryLabels } from '../../data/publications';

export default function PublicationCard({ publication }: { publication: Publication }) {
  const { tx, lang, t } = useLanguage();

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-navy-100 bg-white p-5 shadow-card transition-shadow hover:shadow-elevated">
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
          <FileText size={20} aria-hidden="true" />
        </div>
        {publication.featured && (
          <span className="inline-flex items-center gap-1 rounded-full bg-gold-100 px-2.5 py-1 text-xs font-semibold text-gold-700">
            <Star size={12} fill="currentColor" /> {t('knowledge.featured')}
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-600">
        <span>{publicationCategoryLabels[publication.category][lang]}</span>
        <span className="text-navy-300">•</span>
        <span>{publication.year}</span>
        <span className="text-navy-300">•</span>
        <span className="uppercase text-navy-400">{publication.fileType}</span>
      </div>
      <h3 className="font-bold text-navy-900 leading-snug">{tx(publication.title)}</h3>
      <p className="text-sm text-navy-600 line-clamp-2">{tx(publication.summary)}</p>
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-emerald-700"
      >
        <Download size={16} aria-hidden="true" />
        {t('common.download')} ({(publication.fileSizeKB / 1024).toFixed(1)} MB)
      </a>
    </div>
  );
}
