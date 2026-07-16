import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, Scale, Users2, Award } from 'lucide-react';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeading from '../components/common/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { timeline } from '../data/sustainability';

function About() {
  const { t, lang } = useLanguage();

  const values = [
    { icon: Scale, title: lang === 'ar' ? 'النزاهة' : 'Integrity', body: lang === 'ar' ? 'نلتزم بأعلى معايير الشفافية والمساءلة في كل قرار تمويل.' : 'We uphold the highest standards of transparency and accountability in every financing decision.' },
    { icon: Users2, title: lang === 'ar' ? 'الشراكة' : 'Partnership', body: lang === 'ar' ? 'ننجح من خلال التعاون الوثيق مع الحكومات والمؤسسات والمجتمعات.' : 'We succeed through close collaboration with governments, institutions, and communities.' },
    { icon: Award, title: lang === 'ar' ? 'التميز' : 'Excellence', body: lang === 'ar' ? 'نطبق أعلى معايير العناية الفنية والمالية في كل عملية.' : 'We apply rigorous technical and financial due diligence to every operation.' },
    { icon: ShieldCheck, title: lang === 'ar' ? 'الاستدامة' : 'Sustainability', body: lang === 'ar' ? 'ندمج الاعتبارات البيئية والاجتماعية في صميم عملنا.' : 'We embed environmental and social considerations at the core of our work.' },
  ];

  const governance = [
    { title: lang === 'ar' ? 'مجلس المحافظين' : 'Board of Governors', body: lang === 'ar' ? 'الهيئة العليا لصنع القرار، وتضم ممثلين عن جميع الدول الأعضاء.' : 'The highest decision-making body, comprising representatives from all member states.' },
    { title: lang === 'ar' ? 'مجلس الإدارة' : 'Board of Directors', body: lang === 'ar' ? 'يشرف على العمليات والاستراتيجية المؤسسية على أساس مستمر.' : 'Oversees institutional strategy and operations on an ongoing basis.' },
    { title: lang === 'ar' ? 'الإدارة التنفيذية' : 'Executive Management', body: lang === 'ar' ? 'تدير العمليات اليومية وتنفذ القرارات الاستراتيجية.' : 'Manages day-to-day operations and executes strategic decisions.' },
  ];

  return (
    <div>
      <section className="relative bg-navy-950 py-20 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=60"
            alt=""
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-navy-950/70" />
        </div>
        <div className="container-page relative z-10">
          <Breadcrumbs items={[{ label: t('nav.about') }]} />
          <h1 className="max-w-2xl text-4xl font-extrabold sm:text-5xl">{t('overview.title')}</h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-100">{t('overview.body')}</p>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            { icon: Target, title: t('overview.missionTitle'), body: t('overview.mission') },
            { icon: Eye, title: t('overview.visionTitle'), body: t('overview.vision') },
            { icon: ShieldCheck, title: t('overview.valuesTitle'), body: t('overview.values') },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-navy-100 bg-navy-50/40 p-7">
              <c.icon className="mb-4 text-emerald-600" size={30} aria-hidden="true" />
              <h3 className="mb-2 text-lg font-bold text-navy-900">{c.title}</h3>
              <p className="text-sm leading-relaxed text-navy-600">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy-50/60 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow={t('overview.valuesTitle')} title={lang === 'ar' ? 'القيم التي توجه عملنا' : 'The Values That Guide Our Work'} align="center" />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-6 text-center shadow-card">
                <v.icon className="mx-auto mb-3 text-navy-800" size={26} aria-hidden="true" />
                <h3 className="mb-1.5 font-bold text-navy-900">{v.title}</h3>
                <p className="text-sm text-navy-600">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <SectionHeading eyebrow={lang === 'ar' ? 'الحوكمة' : 'Governance'} title={lang === 'ar' ? 'هيكل حوكمة مؤسسي' : 'A Robust Institutional Governance Structure'} />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {governance.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="rounded-2xl border border-navy-100 p-6"
            >
              <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-800 text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mb-2 font-bold text-navy-900">{g.title}</h3>
              <p className="text-sm text-navy-600">{g.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-white sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow={lang === 'ar' ? 'المسيرة' : 'Our Journey'} title={t('overview.timelineTitle')} light />
          <div className="mt-10 space-y-6 border-s-2 border-emerald-500 ps-6">
            {timeline.map((m) => (
              <div key={m.year} className="relative">
                <span className="absolute -start-[31px] top-1 h-4 w-4 rounded-full bg-emerald-500 ring-4 ring-navy-900" />
                <span className="text-xl font-extrabold text-gold-300">{m.year}</span>
                <p className="mt-1 font-semibold text-white">{m.title[lang]}</p>
                <p className="text-sm text-navy-300">{m.description[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
