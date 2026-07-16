import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Button from '../common/Button';
import StatCard from '../cards/StatCard';
import { useLanguage } from '../../context/LanguageContext';
import { heroStats } from '../../data/dashboard';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1473445730015-841f29a9490b?auto=format&fit=crop&w=2000&q=70"
          alt=""
          className="h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-950/75 to-navy-950" />
      </div>

      <div className="container-page relative z-10 flex flex-col gap-10 py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <span className="mb-5 inline-block rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
            Horizon Development Fund
          </span>
          <h1 className="text-4xl font-extrabold leading-[1.12] sm:text-5xl lg:text-6xl">{t('hero.headline')}</h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-100 sm:text-lg">{t('hero.subhead')}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button as="link" to="/projects" size="lg" variant="secondary" icon={<ArrowRight size={18} />}>
              {t('hero.ctaPrimary')}
            </Button>
            <Button as="link" to="/knowledge?category=annual-report" size="lg" variant="outline" className="!border-white !text-white hover:!bg-white hover:!text-navy-900">
              {t('hero.ctaSecondary')}
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {heroStats.map((stat) => (
            <StatCard
              key={stat.id}
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
              decimals={stat.decimals}
              label={t(stat.labelKey)}
              light
            />
          ))}
        </motion.div>
      </div>

      <a
        href="#overview"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-semibold text-navy-200"
        aria-label={t('hero.scrollHint')}
      >
        {t('hero.scrollHint')}
        <ChevronDown className="animate-bounce" size={20} />
      </a>
    </section>
  );
}
