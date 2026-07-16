import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Drawer from '../common/Drawer';
import Button from '../common/Button';
import Accordion from '../common/Accordion';
import { useLanguage } from '../../context/LanguageContext';

interface NavItem {
  id: string;
  label: string;
  to: string;
  mega?: boolean;
}

interface MegaEntry {
  intro: string;
  columns: { heading: string; links: { label: string; to: string; icon?: string }[] }[];
  viewAllTo: string;
}

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  megaContent: Record<string, MegaEntry>;
}

export default function MobileNav({ isOpen, onClose, navItems, megaContent }: MobileNavProps) {
  const { t } = useLanguage();

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={t('nav.menu')}>
      <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
        {navItems.map((item) =>
          item.mega ? (
            <div key={item.id} className="py-1">
              <Accordion
                items={[
                  {
                    id: item.id,
                    title: item.label,
                    content: (
                      <div className="flex flex-col gap-4">
                        {megaContent[item.id].columns.map((col) => (
                          <div key={col.heading}>
                            <p className="mb-1.5 text-xs font-bold uppercase text-emerald-600">{col.heading}</p>
                            <ul className="space-y-1">
                              {col.links.map((link) => (
                                <li key={link.to}>
                                  <NavLink to={link.to} onClick={onClose} className="block py-1 text-sm text-navy-700">
                                    {link.label}
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <NavLink to={megaContent[item.id].viewAllTo} onClick={onClose} className="text-sm font-bold text-navy-900">
                          {t('megamenu.viewAll')} →
                        </NavLink>
                      </div>
                    ),
                  },
                ]}
              />
            </div>
          ) : (
            <NavLink
              key={item.id}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `rounded-xl px-3 py-3 text-base font-semibold ${isActive ? 'bg-navy-50 text-emerald-700' : 'text-navy-800 hover:bg-navy-50'}`
              }
            >
              {item.label}
            </NavLink>
          ),
        )}
      </nav>
      <div className="mt-6 border-t border-navy-100 pt-6">
        <Button as="link" to="/what-we-do" onClick={onClose} fullWidth variant="secondary" icon={<ArrowRight size={16} />}>
          {t('nav.cta')}
        </Button>
      </div>
    </Drawer>
  );
}
