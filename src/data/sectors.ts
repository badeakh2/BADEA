import type { SectorInfo } from '../types';

// Mock strategic-priority content — replace copy with approved institutional language when available.
export const sectors: SectorInfo[] = [
  {
    id: 'infrastructure',
    name: { en: 'Sustainable Infrastructure', ar: 'البنية التحتية المستدامة' },
    description: { en: 'Financing roads, ports, and transport corridors that connect markets and people.', ar: 'تمويل الطرق والموانئ وممرات النقل التي تربط الأسواق والمجتمعات.' },
    stat: { en: '3,200 km of transport corridors financed', ar: '3,200 كم من ممرات النقل الممولة' },
    icon: 'Building2',
  },
  {
    id: 'energy',
    name: { en: 'Energy Access', ar: 'الوصول إلى الطاقة' },
    description: { en: 'Expanding reliable, affordable, and renewable power generation and grid access.', ar: 'توسيع نطاق توليد الطاقة الموثوقة والمتجددة وبأسعار معقولة والوصول إلى الشبكة.' },
    stat: { en: '4.1 GW of new generation capacity supported', ar: '4.1 غيغاواط من القدرة التوليدية الجديدة المدعومة' },
    icon: 'Zap',
  },
  {
    id: 'water',
    name: { en: 'Water & Sanitation', ar: 'المياه والصرف الصحي' },
    description: { en: 'Delivering clean water access, irrigation systems, and sanitation infrastructure.', ar: 'توفير الوصول إلى المياه النظيفة وأنظمة الري والبنية التحتية للصرف الصحي.' },
    stat: { en: '18 million people gained water access', ar: '18 مليون شخص حصلوا على مياه نظيفة' },
    icon: 'Droplets',
  },
  {
    id: 'agriculture',
    name: { en: 'Food Security', ar: 'الأمن الغذائي' },
    description: { en: 'Strengthening agricultural value chains and resilience of smallholder farmers.', ar: 'تعزيز سلاسل القيمة الزراعية وصمود صغار المزارعين.' },
    stat: { en: '2.4 million farmers reached', ar: '2.4 مليون مزارع مستفيد' },
    icon: 'Wheat',
  },
  {
    id: 'climate',
    name: { en: 'Climate Resilience', ar: 'الصمود المناخي' },
    description: { en: 'Mobilizing climate finance for adaptation, mitigation, and green transition.', ar: 'حشد التمويل المناخي للتكيف والتخفيف والانتقال الأخضر.' },
    stat: { en: '$1.1B in climate-aligned financing', ar: '1.1 مليار دولار من التمويل المتوافق مع المناخ' },
    icon: 'Leaf',
  },
  {
    id: 'private-sector',
    name: { en: 'Private-Sector Development', ar: 'تنمية القطاع الخاص' },
    description: { en: 'Catalyzing private investment through lines of credit and co-financing.', ar: 'تحفيز الاستثمار الخاص من خلال خطوط الائتمان والتمويل المشترك.' },
    stat: { en: '620 SMEs financed through partner banks', ar: '620 مشروعاً صغيراً ممولاً عبر بنوك شريكة' },
    icon: 'Briefcase',
  },
  {
    id: 'health',
    name: { en: 'Healthcare', ar: 'الرعاية الصحية' },
    description: { en: 'Investing in health facilities, supply chains, and public-health systems.', ar: 'الاستثمار في المرافق الصحية وسلاسل الإمداد والأنظمة الصحية العامة.' },
    stat: { en: '410 health facilities upgraded', ar: '410 مرافق صحية تم تحديثها' },
    icon: 'HeartPulse',
  },
  {
    id: 'education',
    name: { en: 'Education & Human Capital', ar: 'التعليم ورأس المال البشري' },
    description: { en: 'Building schools, vocational centers, and digital learning infrastructure.', ar: 'بناء المدارس والمراكز المهنية والبنية التحتية للتعلم الرقمي.' },
    stat: { en: '1,150 schools and training centers built', ar: '1,150 مدرسة ومركز تدريب تم إنشاؤها' },
    icon: 'GraduationCap',
  },
  {
    id: 'digital',
    name: { en: 'Digital Transformation', ar: 'التحول الرقمي' },
    description: { en: 'Supporting connectivity, e-government, and digital financial inclusion.', ar: 'دعم الاتصال والحكومة الإلكترونية والشمول المالي الرقمي.' },
    stat: { en: '9 national digital platforms supported', ar: '9 منصات رقمية وطنية مدعومة' },
    icon: 'Cpu',
  },
];

export const womenYouthStat = {
  name: { en: 'Women & Youth Empowerment', ar: 'تمكين المرأة والشباب' },
  description: { en: 'Mainstreaming inclusion across every operation, from access to finance to skills training.', ar: 'تعميم الشمول في جميع العمليات، من الوصول إلى التمويل إلى التدريب على المهارات.' },
  stat: { en: '38% of direct beneficiaries are women and youth', ar: '38% من المستفيدين المباشرين من النساء والشباب' },
  icon: 'Users',
};

export const regionalIntegrationStat = {
  name: { en: 'Regional Integration', ar: 'التكامل الإقليمي' },
  description: { en: 'Financing cross-border corridors, interconnection lines, and trade facilitation.', ar: 'تمويل الممرات العابرة للحدود وخطوط الربط وتيسير التجارة.' },
  stat: { en: '14 cross-border projects active', ar: '14 مشروعاً عابراً للحدود قيد التنفيذ' },
  icon: 'Network',
};
