import { useState, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, Search, Globe, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import MegaMenu, { type MegaMenuColumn } from '../navigation/MegaMenu';
import MobileNav from '../navigation/MobileNav';
import Button from '../common/Button';
import { useLanguage } from '../../context/LanguageContext';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { sectors } from '../../data/sectors';
import { financingInstruments } from '../../data/financingInstruments';
import { publicationCategoryLabels } from '../../data/publications';

export default function Header() {
  const { t, lang, toggleLang } = useLanguage();
  const scrolled = useScrollPosition(16);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openWithDelay = (id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(id);
  };
  const closeWithDelay = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  const navItems = [
    { id: 'about', label: t('nav.about'), to: '/about' },
    { id: 'what-we-do', label: t('nav.whatWeDo'), to: '/what-we-do', mega: true },
    { id: 'projects', label: t('nav.projects'), to: '/projects', mega: true },
    { id: 'countries', label: t('nav.countries'), to: '/countries' },
    { id: 'partnerships', label: t('nav.partnerships'), to: '/partnerships' },
    { id: 'knowledge', label: t('nav.knowledge'), to: '/knowledge', mega: true },
    { id: 'news', label: t('nav.news'), to: '/news' },
    { id: 'procurement', label: t('nav.procurement'), to: '/procurement' },
    { id: 'careers', label: t('nav.careers'), to: '/careers' },
    { id: 'contact', label: t('nav.contact'), to: '/contact' },
  ];

  const whatWeDoColumns: MegaMenuColumn[] = [
    {
      heading: t('megamenu.sectors'),
      links: sectors.slice(0, 5).map((s) => ({ label: s.name[lang], to: `/what-we-do#${s.id}`, icon: s.icon })),
    },
    {
      heading: t('megamenu.sectors'),
      links: sectors.slice(5).map((s) => ({ label: s.name[lang], to: `/what-we-do#${s.id}`, icon: s.icon })),
    },
    {
      heading: t('megamenu.instruments'),
      links: financingInstruments.slice(0, 5).map((f) => ({ label: f.name[lang], to: `/what-we-do#financing-${f.id}`, icon: f.icon })),
    },
  ];

  const projectsColumns: MegaMenuColumn[] = [
    {
      heading: t('megamenu.sectors'),
      links: sectors.slice(0, 6).map((s) => ({ label: s.name[lang], to: `/projects?sector=${s.id}`, icon: s.icon })),
    },
    {
      heading: t('nav.countries'),
      links: [
        { label: lang === 'ar' ? 'مصر' : 'Egypt', to: '/projects?country=EGY' },
        { label: lang === 'ar' ? 'كينيا' : 'Kenya', to: '/projects?country=KEN' },
        { label: lang === 'ar' ? 'المغرب' : 'Morocco', to: '/projects?country=MAR' },
        { label: lang === 'ar' ? 'نيجيريا' : 'Nigeria', to: '/projects?country=NGA' },
      ],
    },
  ];

  const knowledgeColumns: MegaMenuColumn[] = [
    {
      heading: t('megamenu.resources'),
      links: Object.entries(publicationCategoryLabels)
        .slice(0, 6)
        .map(([key, val]) => ({ label: val[lang], to: `/knowledge?category=${key}` })),
    },
    {
      heading: t('megamenu.resources'),
      links: Object.entries(publicationCategoryLabels)
        .slice(6)
        .map(([key, val]) => ({ label: val[lang], to: `/knowledge?category=${key}` })),
    },
  ];

  const megaContent: Record<string, { intro: string; columns: MegaMenuColumn[]; viewAllTo: string; image: string; title: string }> = {
    'what-we-do': {
      intro: t('megamenu.whatWeDoIntro'),
      columns: whatWeDoColumns,
      viewAllTo: '/what-we-do',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=60',
      title: t('priorities.title'),
    },
    projects: {
      intro: t('megamenu.projectsIntro'),
      columns: projectsColumns,
      viewAllTo: '/projects',
      image: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=600&q=60',
      title: t('projects.title'),
    },
    knowledge: {
      intro: t('megamenu.knowledgeIntro'),
      columns: knowledgeColumns,
      viewAllTo: '/knowledge',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=600&q=60',
      title: t('knowledge.title'),
    },
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-white/95 shadow-card backdrop-blur-md' : 'bg-white'
      }`}
    >
      <div className="border-b border-navy-100/70">
        <div className="container-page hidden items-center justify-end gap-4 py-1.5 text-xs text-navy-500 lg:flex">
          <a href="mailto:info@horizonfund.org" className="hover:text-navy-800">
            info@horizonfund.org
          </a>
          <span className="text-navy-200">|</span>
          <Link to="/procurement" className="hover:text-navy-800">
            {t('nav.procurement')}
          </Link>
          <Link to="/careers" className="hover:text-navy-800">
            {t('nav.careers')}
          </Link>
        </div>
      </div>

      <div className="container-page flex items-center justify-between gap-4 py-3">
        <Logo />

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <div
              key={item.id}
              className="relative"
              onMouseEnter={() => item.mega && openWithDelay(item.id)}
              onMouseLeave={() => item.mega && closeWithDelay()}
            >
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive ? 'text-emerald-700' : 'text-navy-700 hover:text-navy-900'
                  }`
                }
                aria-haspopup={item.mega ? 'true' : undefined}
                aria-expanded={item.mega ? openMenu === item.id : undefined}
              >
                {item.label}
              </NavLink>
              {item.mega && openMenu === item.id && (
                <MegaMenu
                  intro={megaContent[item.id].intro}
                  columns={megaContent[item.id].columns}
                  viewAllTo={megaContent[item.id].viewAllTo}
                  featuredImage={megaContent[item.id].image}
                  featuredTitle={megaContent[item.id].title}
                />
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => setSearchOpen((o) => !o)}
            aria-label={t('nav.search')}
            aria-expanded={searchOpen}
            className="rounded-full p-2.5 text-navy-600 hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-800"
          >
            {searchOpen ? <X size={19} /> : <Search size={19} />}
          </button>
          <button
            onClick={toggleLang}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2.5 text-sm font-semibold text-navy-600 hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-800"
          >
            <Globe size={17} />
            <span className="hidden sm:inline">{lang === 'en' ? 'العربية' : 'English'}</span>
          </button>
          <Button as="link" to="/what-we-do" size="sm" variant="secondary" icon={<ArrowRight size={15} />} className="hidden lg:inline-flex">
            {t('nav.cta')}
          </Button>
          <button
            onClick={() => setMobileOpen(true)}
            aria-label={t('nav.menu')}
            className="rounded-full p-2.5 text-navy-700 hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 xl:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-navy-100 bg-navy-50/60">
          <div className="container-page py-4">
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2"
            >
              <Search size={18} className="text-navy-400" aria-hidden="true" />
              <input
                autoFocus
                type="search"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder={t('common.searchPlaceholder')}
                aria-label={t('nav.search')}
                className="w-full bg-transparent text-navy-800 placeholder:text-navy-400 focus-visible:outline-none"
              />
            </form>
          </div>
        </div>
      )}

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} navItems={navItems} megaContent={megaContent} />
    </header>
  );
}
