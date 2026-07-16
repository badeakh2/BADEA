import { useState } from 'react';
import * as Icons from 'lucide-react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeading from '../components/common/SectionHeading';
import Tabs from '../components/common/Tabs';
import Modal from '../components/common/Modal';
import Accordion from '../components/common/Accordion';
import Button from '../components/common/Button';
import { useLanguage } from '../context/LanguageContext';
import { jobVacancies, careerBenefits } from '../data/careers';
import { formatDate } from '../utils/format';
import type { JobVacancy, JobCategory } from '../types';

function VacancyList({ items, onSelect }: { items: JobVacancy[]; onSelect: (job: JobVacancy) => void }) {
  const { t, tx, lang } = useLanguage();
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((job) => (
        <button
          key={job.id}
          onClick={() => onSelect(job)}
          className="flex flex-col gap-2 rounded-2xl border border-navy-100 bg-white p-5 text-start shadow-card hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-800"
        >
          <span className="w-fit rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-600">{tx(job.department)}</span>
          <h3 className="font-bold text-navy-900">{tx(job.title)}</h3>
          <p className="text-sm text-navy-600 line-clamp-2">{tx(job.description)}</p>
          <p className="text-xs text-navy-500">{tx(job.location)}</p>
          <p className="text-xs font-semibold text-navy-400">
            {t('careersPage.closingDate')}: {formatDate(job.closingDate, lang)}
          </p>
        </button>
      ))}
    </div>
  );
}

export default function Careers() {
  const { t, tx, lang } = useLanguage();
  const [selectedJob, setSelectedJob] = useState<JobVacancy | null>(null);
  const [applied, setApplied] = useState(false);

  const byCategory = (cat: JobCategory) => jobVacancies.filter((j) => j.category === cat);

  const faqs = [
    { id: 'f1', q: lang === 'ar' ? 'كيف أتقدم لوظيفة؟' : 'How do I apply for a position?', a: lang === 'ar' ? 'اختر الوظيفة الشاغرة واضغط على "تقدم الآن" لعرض التفاصيل والتقديم عبر النموذج.' : 'Select a vacancy and click "Apply Now" to view details and submit your application through the form.' },
    { id: 'f2', q: lang === 'ar' ? 'كم تستغرق عملية التوظيف؟' : 'How long does the recruitment process take?', a: lang === 'ar' ? 'تستغرق العملية عادة من 6 إلى 8 أسابيع من الإغلاق إلى العرض النهائي.' : 'The process typically takes 6-8 weeks from closing date to final offer.' },
    { id: 'f3', q: lang === 'ar' ? 'هل التدريب مدفوع الأجر؟' : 'Are internships paid?', a: lang === 'ar' ? 'نعم، تقدم جميع برامج التدريب لدينا بدلاً شهرياً تنافسياً.' : 'Yes, all our internship programs offer a competitive monthly stipend.' },
  ];

  const processSteps = [
    lang === 'ar' ? 'تقديم الطلب عبر الإنترنت' : 'Online Application',
    lang === 'ar' ? 'فحص أولي للسيرة الذاتية' : 'Resume Screening',
    lang === 'ar' ? 'تقييمات ومقابلات' : 'Assessments & Interviews',
    lang === 'ar' ? 'عرض عمل نهائي' : 'Final Offer',
  ];

  const tabs = [
    { id: 'professional', label: lang === 'ar' ? 'وظائف مهنية' : 'Professional', badge: byCategory('professional').length, content: <VacancyList items={byCategory('professional')} onSelect={setSelectedJob} /> },
    { id: 'graduate', label: lang === 'ar' ? 'برامج الخريجين' : 'Graduate Programs', badge: byCategory('graduate').length, content: <VacancyList items={byCategory('graduate')} onSelect={setSelectedJob} /> },
    { id: 'internship', label: lang === 'ar' ? 'التدريب' : 'Internships', badge: byCategory('internship').length, content: <VacancyList items={byCategory('internship')} onSelect={setSelectedJob} /> },
  ];

  return (
    <div>
      <section className="relative bg-navy-950 py-20 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2000&q=60"
            alt=""
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-navy-950/70" />
        </div>
        <div className="container-page relative z-10">
          <Breadcrumbs items={[{ label: t('nav.careers') }]} />
          <SectionHeading eyebrow={t('careersPage.eyebrow')} title={t('careersPage.title')} body={t('careersPage.body')} light level="h1" />
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <SectionHeading eyebrow={t('careersPage.benefitsTitle')} title={t('careersPage.benefitsTitle')} />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {careerBenefits.map((b) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[b.icon] ?? Icons.Star;
            return (
              <div key={b.titleKey} className="flex flex-col gap-2 rounded-2xl border border-navy-100 bg-navy-50/40 p-6">
                <Icon className="text-emerald-600" size={26} aria-hidden="true" />
                <h3 className="font-bold text-navy-900">{t(b.titleKey)}</h3>
                <p className="text-sm text-navy-600">{t(b.descKey)}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-navy-50/60 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow={t('careersPage.vacanciesTitle')} title={t('careersPage.vacanciesTitle')} />
          <div className="mt-10">
            <Tabs tabs={tabs} />
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <SectionHeading eyebrow={t('careersPage.processTitle')} title={t('careersPage.processTitle')} />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-4">
          {processSteps.map((step, i) => (
            <div key={step} className="rounded-2xl border border-navy-100 p-6 text-center">
              <span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-navy-800 text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="font-semibold text-navy-800">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy-50/60 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow={t('careersPage.faqTitle')} title={t('careersPage.faqTitle')} />
          <div className="mt-10 max-w-2xl">
            <Accordion items={faqs.map((f) => ({ id: f.id, title: f.q, content: f.a }))} />
          </div>
        </div>
      </section>

      <Modal
        isOpen={!!selectedJob}
        onClose={() => {
          setSelectedJob(null);
          setApplied(false);
        }}
        title={selectedJob ? tx(selectedJob.title) : ''}
      >
        {selectedJob && !applied && (
          <div className="flex flex-col gap-5">
            <p className="text-sm text-navy-600">{tx(selectedJob.description)}</p>
            <div className="grid grid-cols-2 gap-4 rounded-xl bg-navy-50/60 p-4">
              <div>
                <p className="text-xs font-semibold text-navy-400">{tx(selectedJob.department)}</p>
                <p className="text-sm font-bold text-navy-800">{tx(selectedJob.location)}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-navy-400">{t('careersPage.closingDate')}</p>
                <p className="text-sm font-bold text-navy-800">{formatDate(selectedJob.closingDate, lang)}</p>
              </div>
            </div>
            <div>
              <p className="mb-1 text-sm font-bold text-navy-900">{lang === 'ar' ? 'المسؤوليات' : 'Responsibilities'}</p>
              <ul className="list-inside list-disc space-y-1 text-sm text-navy-600">
                {selectedJob.responsibilities.map((r, i) => (
                  <li key={i}>{tx(r)}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-1 text-sm font-bold text-navy-900">{lang === 'ar' ? 'المؤهلات' : 'Qualifications'}</p>
              <ul className="list-inside list-disc space-y-1 text-sm text-navy-600">
                {selectedJob.qualifications.map((q, i) => (
                  <li key={i}>{tx(q)}</li>
                ))}
              </ul>
            </div>
            <Button onClick={() => setApplied(true)} variant="secondary" icon={<ArrowRight size={16} />}>
              {t('careersPage.applyNow')}
            </Button>
          </div>
        )}
        {applied && (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <CheckCircle2 className="text-emerald-600" size={44} />
            <p className="text-lg font-bold text-navy-900">{t('contact.successTitle')}</p>
            <p className="text-sm text-navy-600">{t('contact.successBody')}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
