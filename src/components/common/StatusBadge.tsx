import { useLanguage } from '../../context/LanguageContext';

const colorMap: Record<string, string> = {
  active: 'bg-emerald-100 text-emerald-700',
  completed: 'bg-navy-100 text-navy-700',
  pipeline: 'bg-gold-100 text-gold-700',
  'under-review': 'bg-amber-100 text-amber-700',
  open: 'bg-emerald-100 text-emerald-700',
  closed: 'bg-gray-200 text-gray-600',
  awarded: 'bg-navy-100 text-navy-700',
}

export default function StatusBadge({ status }: { status: string }) {
  const { t } = useLanguage();
  const classes = colorMap[status] ?? 'bg-gray-100 text-gray-700';
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${classes}`}>
      {t(`status.${status}`)}
    </span>
  );
}
