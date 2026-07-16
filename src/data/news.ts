import type { NewsArticle, EventItem } from '../types';

// Mock newsroom content — sample articles for demonstration purposes only.
export const newsArticles: NewsArticle[] = [
  {
    id: 'news-001',
    title: { en: 'Fund Approves Record $1.4 Billion in Annual Financing', ar: 'الصندوق يوافق على تمويل سنوي قياسي بقيمة 1.4 مليار دولار' },
    category: 'press-release',
    date: '2026-06-18',
    summary: { en: 'Board approvals for 2025 reached an all-time high, led by infrastructure and climate financing.', ar: 'بلغت موافقات المجلس لعام 2025 أعلى مستوى لها على الإطلاق، بقيادة تمويل البنية التحتية والمناخ.' },
    body: { en: 'The Board of Governors approved a record $1.4 billion in new financing commitments across 52 projects in 2025, reflecting sustained demand for infrastructure, climate resilience, and private-sector development financing across member countries. Infrastructure and energy accounted for nearly half of new approvals, while climate-aligned financing grew 22% year-on-year.', ar: 'وافق مجلس المحافظين على التزامات تمويل جديدة قياسية بقيمة 1.4 مليار دولار عبر 52 مشروعاً في عام 2025، مما يعكس الطلب المستمر على تمويل البنية التحتية والصمود المناخي وتنمية القطاع الخاص في الدول الأعضاء. وشكلت البنية التحتية والطاقة ما يقرب من نصف الموافقات الجديدة، بينما نما التمويل المتوافق مع المناخ بنسبة 22% على أساس سنوي.' },
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'news-002',
    title: { en: 'New Partnership Agreement Signed with Regional Development Bank', ar: 'توقيع اتفاقية شراكة جديدة مع بنك تنمية إقليمي' },
    category: 'partnership',
    date: '2026-05-30',
    summary: { en: 'A co-financing framework will mobilize $500 million for cross-border infrastructure by 2028.', ar: 'سيحشد إطار التمويل المشترك 500 مليون دولار للبنية التحتية العابرة للحدود بحلول 2028.' },
    body: { en: 'The agreement establishes a joint co-financing platform aimed at accelerating regional infrastructure and energy-interconnection projects. Both institutions will align appraisal and safeguards standards to streamline joint operations and reduce preparation timelines by up to 30%.', ar: 'ترسي الاتفاقية منصة تمويل مشترك تهدف إلى تسريع مشاريع البنية التحتية الإقليمية والربط الكهربائي. وستعمل المؤسستان على مواءمة معايير التقييم والضمانات لتبسيط العمليات المشتركة وتقليص فترات الإعداد بنسبة تصل إلى 30%.' },
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'news-003',
    title: { en: 'Solar Corridor Project Reaches 250 MW Milestone', ar: 'مشروع الممر الشمسي يبلغ محطة 250 ميغاواط' },
    category: 'project-announcement',
    date: '2026-05-12',
    summary: { en: 'The Atlas Solar Corridor has reached full generation capacity, powering 400,000 households.', ar: 'وصل ممر أطلس الشمسي إلى كامل طاقته التوليدية، ليزود 400,000 أسرة بالكهرباء.' },
    body: { en: 'Construction on the final phase of the Atlas Solar Corridor has concluded, bringing the plant to its full 250 MW capacity. The project is expected to displace over 310,000 tonnes of CO2 emissions annually while strengthening national grid stability.', ar: 'اكتملت أعمال البناء في المرحلة الأخيرة من ممر أطلس الشمسي، ليصل المصنع إلى كامل طاقته البالغة 250 ميغاواط. ومن المتوقع أن يقلل المشروع أكثر من 310,000 طن من انبعاثات ثاني أكسيد الكربون سنوياً مع تعزيز استقرار الشبكة الوطنية.' },
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'news-004',
    title: { en: 'Annual Development Forum Convenes in Cairo', ar: 'انعقاد منتدى التنمية السنوي في القاهرة' },
    category: 'event',
    date: '2026-04-22',
    summary: { en: 'Policymakers and financiers gathered to discuss regional cooperation and climate finance.', ar: 'اجتمع صناع القرار والممولون لمناقشة التعاون الإقليمي والتمويل المناخي.' },
    body: { en: 'The forum brought together over 400 delegates from governments, multilateral institutions, and the private sector to explore innovative financing models for regional infrastructure and climate adaptation.', ar: 'جمع المنتدى أكثر من 400 مندوب من الحكومات والمؤسسات متعددة الأطراف والقطاع الخاص لاستكشاف نماذج تمويل مبتكرة للبنية التحتية الإقليمية والتكيف مع المناخ.' },
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'news-005',
    title: { en: 'Governor Delivers Keynote on Regional Food Security', ar: 'كلمة رئيسية للمحافظ حول الأمن الغذائي الإقليمي' },
    category: 'speech',
    date: '2026-03-15',
    summary: { en: 'Remarks emphasized the urgency of climate-smart agricultural investment.', ar: 'أكدت الكلمة على ضرورة الاستثمار الزراعي الذكي مناخياً.' },
    body: { en: 'In remarks delivered at the Regional Food Security Summit, the Governor called for tripling investment in climate-smart agriculture over the next decade to safeguard food systems against increasing climate volatility.', ar: 'دعا المحافظ في كلمته أمام قمة الأمن الغذائي الإقليمي إلى مضاعفة الاستثمار في الزراعة الذكية مناخياً ثلاث مرات خلال العقد المقبل لحماية النظم الغذائية من التقلبات المناخية المتزايدة.' },
    image: 'https://images.unsplash.com/photo-1560523159-4a9692d222f8?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'news-006',
    title: { en: 'New Trade Finance Facility Launched for SMEs', ar: 'إطلاق مرفق جديد لتمويل التجارة للمشاريع الصغيرة والمتوسطة' },
    category: 'news',
    date: '2026-02-27',
    summary: { en: 'A $200 million facility will support small exporters across member countries.', ar: 'سيدعم مرفق بقيمة 200 مليون دولار صغار المصدرين في الدول الأعضاء.' },
    body: { en: 'The new trade finance facility will provide letters of credit confirmation and pre-shipment financing to small and medium exporters, addressing a critical liquidity gap identified in recent market assessments.', ar: 'سيوفر مرفق تمويل التجارة الجديد تأكيد خطابات الاعتماد وتمويل ما قبل الشحن للمصدرين الصغار والمتوسطين، مما يعالج فجوة سيولة حرجة تم تحديدها في تقييمات السوق الأخيرة.' },
    image: 'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1200&q=70',
  },
];

export const events: EventItem[] = [
  {
    id: 'evt-001',
    title: { en: 'Annual Development Forum 2026', ar: 'منتدى التنمية السنوي 2026' },
    date: '2026-10-14',
    location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    description: { en: 'A flagship gathering of policymakers, investors, and development partners.', ar: 'تجمع رئيسي لصناع القرار والمستثمرين والشركاء الإنمائيين.' },
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'evt-002',
    title: { en: 'Climate Finance Investors Roundtable', ar: 'طاولة مستديرة لمستثمري التمويل المناخي' },
    date: '2026-09-02',
    location: { en: 'Nairobi, Kenya', ar: 'نيروبي، كينيا' },
    description: { en: 'Private-sector dialogue on scaling climate-aligned investment vehicles.', ar: 'حوار مع القطاع الخاص حول توسيع أدوات الاستثمار المتوافقة مع المناخ.' },
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'evt-003',
    title: { en: 'Regional Procurement & Vendor Day', ar: 'يوم المشتريات والموردين الإقليمي' },
    date: '2026-08-11',
    location: { en: 'Virtual', ar: 'عبر الإنترنت' },
    description: { en: 'A briefing for prospective suppliers and consultants on upcoming opportunities.', ar: 'جلسة تعريفية للموردين والاستشاريين المحتملين حول الفرص القادمة.' },
    image: 'https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=1200&q=70',
  },
];

export const newsCategoryLabels: Record<string, { en: string; ar: string }> = {
  news: { en: 'News', ar: 'أخبار' },
  'press-release': { en: 'Press Release', ar: 'بيان صحفي' },
  'project-announcement': { en: 'Project Announcement', ar: 'إعلان مشروع' },
  partnership: { en: 'Partnership', ar: 'شراكة' },
  event: { en: 'Event', ar: 'فعالية' },
  speech: { en: 'Speech', ar: 'كلمة' },
};
