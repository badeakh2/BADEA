import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface Crumb {
  label: string;
  to?: string;
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { dir, t } = useLanguage();
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-navy-500">
        <li>
          <Link to="/" className="hover:text-navy-800 hover:underline">
            {t('nav.home')}
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center gap-2">
            <ChevronRight size={14} className={dir === 'rtl' ? 'rotate-180' : ''} aria-hidden="true" />
            {item.to ? (
              <Link to={item.to} className="hover:text-navy-800 hover:underline">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-navy-800" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
