import type { ESGIndicator, SDGGoal, TimelineMilestone, CaseStudy } from '../types';

export const esgIndicators: ESGIndicator[] = [
  { id: 'esg-1', labelKey: { en: 'Climate-aligned financing share', ar: 'حصة التمويل المتوافق مع المناخ' }, value: 27, target: 35, unit: '%' },
  { id: 'esg-2', labelKey: { en: 'Projects with gender action plans', ar: 'المشاريع ذات خطط عمل النوع الاجتماعي' }, value: 64, target: 80, unit: '%' },
  { id: 'esg-3', labelKey: { en: 'Projects under E&S safeguard monitoring', ar: 'المشاريع الخاضعة لمراقبة الضمانات البيئية والاجتماعية' }, value: 100, target: 100, unit: '%' },
  { id: 'esg-4', labelKey: { en: 'Renewable share of energy portfolio', ar: 'حصة الطاقة المتجددة في محفظة الطاقة' }, value: 58, target: 70, unit: '%' },
  { id: 'esg-5', labelKey: { en: 'Independent board members', ar: 'أعضاء مجلس الإدارة المستقلون' }, value: 42, target: 50, unit: '%' },
];

export const climateFinancingTrend = [
  { year: 2020, amount: 420 },
  { year: 2021, amount: 560 },
  { year: 2022, amount: 780 },
  { year: 2023, amount: 990 },
  { year: 2024, amount: 1280 },
  { year: 2025, amount: 1650 },
];

export const sdgGoals: SDGGoal[] = [
  { id: 1, name: { en: 'No Poverty', ar: 'القضاء على الفقر' }, color: '#e5233d', relatedProjects: 62 },
  { id: 2, name: { en: 'Zero Hunger', ar: 'القضاء على الجوع' }, color: '#dda73a', relatedProjects: 94 },
  { id: 3, name: { en: 'Good Health & Well-Being', ar: 'الصحة الجيدة والرفاه' }, color: '#4ca146', relatedProjects: 58 },
  { id: 4, name: { en: 'Quality Education', ar: 'التعليم الجيد' }, color: '#c5192d', relatedProjects: 52 },
  { id: 5, name: { en: 'Gender Equality', ar: 'المساواة بين الجنسين' }, color: '#ef402c', relatedProjects: 41 },
  { id: 6, name: { en: 'Clean Water & Sanitation', ar: 'المياه النظيفة والصرف الصحي' }, color: '#26bde2', relatedProjects: 61 },
  { id: 7, name: { en: 'Affordable & Clean Energy', ar: 'طاقة نظيفة وبأسعار معقولة' }, color: '#fcc30b', relatedProjects: 76 },
  { id: 8, name: { en: 'Decent Work & Economic Growth', ar: 'العمل اللائق ونمو الاقتصاد' }, color: '#a21942', relatedProjects: 88 },
  { id: 9, name: { en: 'Industry, Innovation & Infrastructure', ar: 'الصناعة والابتكار والبنية التحتية' }, color: '#fd6925', relatedProjects: 128 },
  { id: 13, name: { en: 'Climate Action', ar: 'العمل المناخي' }, color: '#3f7e44', relatedProjects: 47 },
  { id: 17, name: { en: 'Partnerships for the Goals', ar: 'عقد الشراكات لتحقيق الأهداف' }, color: '#19486a', relatedProjects: 39 },
];

export const timeline: TimelineMilestone[] = [
  { year: 1975, title: { en: 'Founding Charter Signed', ar: 'توقيع الميثاق التأسيسي' }, description: { en: 'The institution was established by founding member states to advance shared development goals.', ar: 'تأسست المؤسسة من قبل الدول الأعضاء المؤسسة لتحقيق أهداف تنموية مشتركة.' } },
  { year: 1982, title: { en: 'First Regional Infrastructure Program', ar: 'أول برنامج إقليمي للبنية التحتية' }, description: { en: 'Launched the first multi-country transport financing program.', ar: 'إطلاق أول برنامج تمويل نقل متعدد الدول.' } },
  { year: 1996, title: { en: 'Private-Sector Window Established', ar: 'إنشاء نافذة القطاع الخاص' }, description: { en: 'Expanded the mandate to directly finance private-sector enterprises.', ar: 'توسيع الولاية لتمويل مؤسسات القطاع الخاص مباشرة.' } },
  { year: 2008, title: { en: 'AAA Credit Rating Achieved', ar: 'الحصول على تصنيف ائتماني AAA' }, description: { en: 'International rating agencies affirmed the institution\'s top-tier creditworthiness.', ar: 'أكدت وكالات التصنيف الدولية الجدارة الائتمانية العالية للمؤسسة.' } },
  { year: 2015, title: { en: 'Sustainable Development Goals Alignment', ar: 'المواءمة مع أهداف التنمية المستدامة' }, description: { en: 'Adopted a strategy framework fully aligned with the 2030 Agenda.', ar: 'اعتماد إطار استراتيجي متوافق بالكامل مع خطة 2030.' } },
  { year: 2021, title: { en: 'Climate Finance Strategy Launched', ar: 'إطلاق استراتيجية التمويل المناخي' }, description: { en: 'Committed to doubling climate-aligned financing by 2027.', ar: 'التزام بمضاعفة التمويل المتوافق مع المناخ بحلول 2027.' } },
  { year: 2025, title: { en: '$12.4 Billion in Cumulative Financing', ar: '12.4 مليار دولار من التمويل التراكمي' }, description: { en: 'Surpassed a cumulative milestone across 486 development projects.', ar: 'تجاوز محطة تراكمية عبر 486 مشروعاً تنموياً.' } },
];

export const sustainabilityCaseStudies: CaseStudy[] = [
  {
    id: 'sus-cs-1',
    title: { en: 'Mangrove Restoration Alongside Coastal Housing', ar: 'استعادة أشجار المانغروف إلى جانب الإسكان الساحلي' },
    countryCode: 'MOZ',
    summary: { en: 'Combining ecosystem restoration with resilient housing to protect vulnerable coastlines.', ar: 'الجمع بين استعادة النظام البيئي والإسكان المقاوم لحماية السواحل الهشة.' },
    image: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'sus-cs-2',
    title: { en: 'Gender-Responsive Credit Lines for Women Entrepreneurs', ar: 'خطوط ائتمان مراعية للنوع الاجتماعي لسيدات الأعمال' },
    countryCode: 'GHA',
    summary: { en: 'Dedicated credit windows increased women-owned SME financing by 40%.', ar: 'زادت نوافذ الائتمان المخصصة تمويل المشاريع الصغيرة المملوكة للنساء بنسبة 40%.' },
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=900&q=70',
  },
];
