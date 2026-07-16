import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import { useLanguage } from '../../context/LanguageContext';
import { timeline } from '../../data/sustainability';

export default function InstitutionalOverview() {
  const { t, lang } = useLanguage();

  const cards = [
    { icon: Target, title: t('overview.missionTitle'), body: t('overview.mission') },
    { icon: Eye, title: t('overview.visionTitle'), body: t('overview.vision') },
    { icon: ShieldCheck, title: t('overview.valuesTitle'), body: t('overview.values') },
  ];

  return (
    <section id="overview" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow={t('overview.eyebrow')} title={t('overview.title')} body={t('overview.body')} />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-navy-100 bg-navy-50/40 p-7"
            >
              <card.icon className="mb-4 text-emerald-600" size={30} aria-hidden="true" />
              <h3 className="mb-2 text-lg font-bold text-navy-900">{card.title}</h3>
              <p className="text-sm leading-relaxed text-navy-600">{card.body}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="mb-8 text-xl font-bold text-navy-900">{t('overview.timelineTitle')}</h3>
          <div className="relative overflow-x-auto pb-4">
            <div className="flex min-w-max gap-0">
              {timeline.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="relative w-64 shrink-0 border-s-2 border-emerald-500 ps-5 pb-2"
                >
                  <span className="absolute -start-[9px] top-0 h-4 w-4 rounded-full bg-emerald-500 ring-4 ring-white" />
                  <span className="text-2xl font-extrabold text-navy-900">{milestone.year}</span>
                  <p className="mt-1 text-sm font-semibold text-navy-800">{milestone.title[lang]}</p>
                  <p className="mt-1 text-xs leading-relaxed text-navy-500">{milestone.description[lang]}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Button as="link" to="/about" variant="outline" icon={<ArrowRight size={16} />}>
            {t('overview.aboutLink')}
          </Button>
        </div>
      </div>
    </section>
  );
}
