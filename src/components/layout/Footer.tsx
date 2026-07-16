import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';
import NewsletterForm from '../forms/NewsletterForm';
import { FacebookIcon, XIcon, LinkedInIcon, YouTubeIcon } from '../common/SocialIcons';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { label: t('nav.about'), to: '/about' },
    { label: t('nav.whatWeDo'), to: '/what-we-do' },
    { label: t('nav.projects'), to: '/projects' },
    { label: t('nav.countries'), to: '/countries' },
    { label: t('nav.partnerships'), to: '/partnerships' },
  ];

  const resourceLinks = [
    { label: t('nav.knowledge'), to: '/knowledge' },
    { label: t('nav.sustainability'), to: '/sustainability' },
    { label: t('nav.news'), to: '/news' },
    { label: t('nav.procurement'), to: '/procurement' },
    { label: t('nav.careers'), to: '/careers' },
  ];

  const legalLinks = [
    { label: t('footer.terms'), to: '/terms' },
    { label: t('footer.privacy'), to: '/privacy' },
    { label: t('footer.accessibility'), to: '/accessibility' },
  ];

  const socials = [
    { icon: FacebookIcon, label: 'Facebook', href: '#' },
    { icon: XIcon, label: 'X (Twitter)', href: '#' },
    { icon: LinkedInIcon, label: 'LinkedIn', href: '#' },
    { icon: YouTubeIcon, label: 'YouTube', href: '#' },
  ];

  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="container-page grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-2 flex flex-col gap-4">
          <Logo light />
          <p className="max-w-sm text-sm leading-relaxed text-navy-300">{t('footer.description')}</p>
          <ul className="flex flex-col gap-2 text-sm text-navy-300">
            <li className="flex items-center gap-2">
              <MapPin size={15} className="shrink-0 text-gold-300" />
              <span>Horizon Plaza, Nile Corniche, Cairo, Egypt</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="shrink-0 text-gold-300" />
              <span dir="ltr">+20 2 1234 5678</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="shrink-0 text-gold-300" />
              <span>info@horizonfund.org</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">{t('footer.quickLinks')}</h3>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-navy-300 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">{t('footer.resources')}</h3>
          <ul className="space-y-2.5 text-sm">
            {resourceLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-navy-300 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-1">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">{t('newsletter.title')}</h3>
          <p className="mb-4 text-sm text-navy-300">{t('newsletter.body')}</p>
          <NewsletterForm light />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-navy-400">
            © {new Date().getFullYear()} Horizon Development Fund. {t('footer.copyright')}
          </p>
          <ul className="flex flex-wrap items-center gap-4 text-xs text-navy-400">
            {legalLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-navy-200 hover:bg-emerald-600 hover:text-white"
              >
                <s.icon width={16} height={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
