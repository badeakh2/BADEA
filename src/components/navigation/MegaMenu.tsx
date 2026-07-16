import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export interface MegaMenuColumn {
  heading: string;
  links: { label: string; to: string; icon?: string }[];
}

interface MegaMenuProps {
  intro: string;
  columns: MegaMenuColumn[];
  viewAllTo: string;
  featuredImage?: string;
  featuredTitle?: string;
  featuredTo?: string;
}

export default function MegaMenu({ intro, columns, viewAllTo, featuredImage, featuredTitle, featuredTo }: MegaMenuProps) {
  const { t } = useLanguage();

  return (
    <div className="absolute start-0 top-full z-50 w-screen max-w-4xl rounded-2xl border border-navy-100 bg-white p-6 shadow-elevated">
      <p className="mb-4 max-w-sm text-sm text-navy-500">{intro}</p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {columns.map((col) => (
          <div key={col.heading}>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wide text-emerald-600">{col.heading}</h4>
            <ul className="space-y-2">
              {col.links.map((link) => {
                const Icon = link.icon ? (Icons as unknown as Record<string, Icons.LucideIcon>)[link.icon] : undefined;
                return (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-navy-700 hover:bg-navy-50 hover:text-navy-900"
                    >
                      {Icon && <Icon size={15} className="text-navy-400" aria-hidden="true" />}
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        {featuredImage && (
          <Link to={featuredTo ?? viewAllTo} className="group relative hidden overflow-hidden rounded-xl sm:block">
            <img src={featuredImage} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
            <span className="absolute bottom-3 start-3 text-sm font-semibold text-white">{featuredTitle}</span>
          </Link>
        )}
      </div>
      <div className="mt-5 border-t border-navy-100 pt-4">
        <Link to={viewAllTo} className="text-sm font-bold text-navy-800 hover:text-emerald-700">
          {t('megamenu.viewAll')} →
        </Link>
      </div>
    </div>
  );
}
