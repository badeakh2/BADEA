import Breadcrumbs from '../components/common/Breadcrumbs';
import { useLanguage } from '../context/LanguageContext';

interface LegalPageProps {
  titleKey: 'footer.terms' | 'footer.privacy' | 'footer.accessibility';
}

const bodyText: Record<LegalPageProps['titleKey'], { en: string; ar: string }> = {
  'footer.terms': {
    en: 'These terms and conditions govern the use of this website. By accessing this site, you agree to comply with applicable policies regarding intellectual property, data use, and permitted content reproduction. This is placeholder legal content for demonstration purposes.',
    ar: 'تحكم هذه الشروط والأحكام استخدام هذا الموقع. من خلال الوصول إلى هذا الموقع، فإنك توافق على الامتثال للسياسات المعمول بها المتعلقة بالملكية الفكرية واستخدام البيانات وإعادة إنتاج المحتوى المسموح به. هذا محتوى قانوني نائب لأغراض العرض التوضيحي.',
  },
  'footer.privacy': {
    en: 'We are committed to protecting the privacy of visitors and stakeholders. Personal information submitted through this website is processed in accordance with applicable data-protection standards and used solely for the purposes disclosed at the point of collection. This is placeholder legal content for demonstration purposes.',
    ar: 'نحن ملتزمون بحماية خصوصية الزوار وأصحاب المصلحة. تتم معالجة المعلومات الشخصية المقدمة عبر هذا الموقع وفقاً لمعايير حماية البيانات المعمول بها وتُستخدم فقط للأغراض المعلنة عند جمعها. هذا محتوى قانوني نائب لأغراض العرض التوضيحي.',
  },
  'footer.accessibility': {
    en: 'This website strives to meet WCAG 2.1 AA accessibility standards, including keyboard navigation, sufficient color contrast, and screen-reader compatibility. If you encounter an accessibility barrier, please contact our team so we can address it.',
    ar: 'يسعى هذا الموقع للامتثال لمعايير إمكانية الوصول WCAG 2.1 AA، بما في ذلك التنقل بلوحة المفاتيح وتباين الألوان الكافي وتوافق قارئ الشاشة. إذا واجهت أي عائق في الوصول، يرجى التواصل مع فريقنا لمعالجته.',
  },
};

export default function LegalPage({ titleKey }: LegalPageProps) {
  const { t, lang } = useLanguage();
  return (
    <div className="container-page py-16 sm:py-24">
      <Breadcrumbs items={[{ label: t(titleKey) }]} />
      <h1 className="mb-6 text-3xl font-extrabold text-navy-900">{t(titleKey)}</h1>
      <p className="max-w-3xl leading-relaxed text-navy-600">{bodyText[titleKey][lang]}</p>
    </div>
  );
}
