import type { JobVacancy } from '../types';

// Mock career listings — sample records for demonstration purposes only.
export const jobVacancies: JobVacancy[] = [
  {
    id: 'job-001',
    title: { en: 'Senior Infrastructure Investment Officer', ar: 'موظف استثمار أول في البنية التحتية' },
    category: 'professional',
    department: { en: 'Infrastructure Financing', ar: 'تمويل البنية التحتية' },
    location: { en: 'Headquarters', ar: 'المقر الرئيسي' },
    closingDate: '2026-08-20',
    type: 'full-time',
    description: { en: 'Lead the appraisal and structuring of large-scale infrastructure financing operations.', ar: 'قيادة تقييم وهيكلة عمليات تمويل البنية التحتية واسعة النطاق.' },
    responsibilities: [
      { en: 'Lead due diligence and financial structuring for infrastructure projects', ar: 'قيادة العناية الواجبة والهيكلة المالية لمشاريع البنية التحتية' },
      { en: 'Coordinate with co-financing partners and government counterparts', ar: 'التنسيق مع شركاء التمويل المشترك والنظراء الحكوميين' },
      { en: 'Mentor junior investment officers', ar: 'توجيه موظفي الاستثمار المبتدئين' },
    ],
    qualifications: [
      { en: '10+ years in infrastructure finance or investment banking', ar: '10 سنوات خبرة أو أكثر في تمويل البنية التحتية أو الخدمات المصرفية الاستثمارية' },
      { en: 'Advanced degree in finance, economics, or engineering', ar: 'درجة علمية متقدمة في المالية أو الاقتصاد أو الهندسة' },
      { en: 'Fluency in English and Arabic preferred', ar: 'يفضل إتقان اللغتين الإنجليزية والعربية' },
    ],
  },
  {
    id: 'job-002',
    title: { en: 'Climate Finance Specialist', ar: 'أخصائي تمويل مناخي' },
    category: 'professional',
    department: { en: 'Sustainability & ESG', ar: 'الاستدامة والحوكمة البيئية والاجتماعية' },
    location: { en: 'Headquarters', ar: 'المقر الرئيسي' },
    closingDate: '2026-07-31',
    type: 'full-time',
    description: { en: 'Design and appraise climate-aligned financing instruments across the project pipeline.', ar: 'تصميم وتقييم أدوات التمويل المتوافقة مع المناخ عبر خط أنابيب المشاريع.' },
    responsibilities: [
      { en: 'Screen projects for climate risk and mitigation potential', ar: 'فحص المشاريع من حيث المخاطر المناخية وإمكانات التخفيف' },
      { en: 'Support development of green and blue bond frameworks', ar: 'دعم تطوير أطر السندات الخضراء والزرقاء' },
    ],
    qualifications: [
      { en: '6+ years in climate or environmental finance', ar: '6 سنوات خبرة أو أكثر في التمويل المناخي أو البيئي' },
      { en: 'Familiarity with international climate-finance taxonomies', ar: 'معرفة بتصنيفات التمويل المناخي الدولية' },
    ],
  },
  {
    id: 'job-003',
    title: { en: 'Legal Counsel — Private Sector Operations', ar: 'مستشار قانوني - عمليات القطاع الخاص' },
    category: 'professional',
    department: { en: 'Legal Affairs', ar: 'الشؤون القانونية' },
    location: { en: 'Headquarters', ar: 'المقر الرئيسي' },
    closingDate: '2026-09-10',
    type: 'full-time',
    description: { en: 'Provide legal advisory on private-sector transactions and co-financing agreements.', ar: 'تقديم المشورة القانونية بشأن معاملات القطاع الخاص واتفاقيات التمويل المشترك.' },
    responsibilities: [
      { en: 'Draft and negotiate financing agreements', ar: 'صياغة والتفاوض على اتفاقيات التمويل' },
      { en: 'Advise on regulatory compliance across jurisdictions', ar: 'تقديم المشورة بشأن الامتثال التنظيمي عبر الولايات القضائية' },
    ],
    qualifications: [
      { en: 'Law degree with 8+ years relevant experience', ar: 'شهادة في القانون مع 8 سنوات خبرة ذات صلة' },
      { en: 'Experience with multilateral development finance preferred', ar: 'يفضل وجود خبرة في التمويل الإنمائي متعدد الأطراف' },
    ],
  },
  {
    id: 'job-004',
    title: { en: 'Graduate Development Program — Class of 2027', ar: 'برنامج الخريجين التنموي - دفعة 2027' },
    category: 'graduate',
    department: { en: 'Multiple Departments', ar: 'إدارات متعددة' },
    location: { en: 'Headquarters', ar: 'المقر الرئيسي' },
    closingDate: '2026-10-01',
    type: 'full-time',
    description: { en: 'A two-year rotational program for outstanding recent graduates across core departments.', ar: 'برنامج تناوب لمدة عامين للخريجين المتميزين حديثاً عبر الإدارات الأساسية.' },
    responsibilities: [
      { en: 'Rotate across investment, sustainability, and knowledge departments', ar: 'التناوب بين إدارات الاستثمار والاستدامة والمعرفة' },
      { en: 'Complete structured mentorship and training modules', ar: 'إكمال وحدات إرشاد وتدريب منظمة' },
    ],
    qualifications: [
      { en: 'Master\'s degree completed within the last 2 years', ar: 'درجة الماجستير مكتملة خلال آخر عامين' },
      { en: 'Strong analytical and communication skills', ar: 'مهارات تحليلية وتواصلية قوية' },
    ],
  },
  {
    id: 'job-005',
    title: { en: 'Summer Internship — Economic Research', ar: 'تدريب صيفي - البحث الاقتصادي' },
    category: 'internship',
    department: { en: 'Economic Research', ar: 'البحث الاقتصادي' },
    location: { en: 'Headquarters', ar: 'المقر الرئيسي' },
    closingDate: '2026-05-15',
    type: 'internship',
    description: { en: 'A 10-week internship supporting macroeconomic and sector research.', ar: 'تدريب لمدة 10 أسابيع لدعم البحث الاقتصادي الكلي والقطاعي.' },
    responsibilities: [
      { en: 'Support data collection and analysis for research papers', ar: 'دعم جمع البيانات وتحليلها للأوراق البحثية' },
      { en: 'Prepare briefing notes for senior economists', ar: 'إعداد مذكرات إحاطة لكبار الاقتصاديين' },
    ],
    qualifications: [
      { en: 'Enrolled in a graduate program in economics or related field', ar: 'مسجل في برنامج دراسات عليا في الاقتصاد أو مجال ذي صلة' },
    ],
  },
  {
    id: 'job-006',
    title: { en: 'Procurement Officer', ar: 'موظف مشتريات' },
    category: 'professional',
    department: { en: 'Procurement', ar: 'المشتريات' },
    location: { en: 'Headquarters', ar: 'المقر الرئيسي' },
    closingDate: '2026-08-05',
    type: 'full-time',
    description: { en: 'Manage procurement processes for goods, works, and consulting services.', ar: 'إدارة عمليات الشراء للسلع والأعمال والخدمات الاستشارية.' },
    responsibilities: [
      { en: 'Prepare bidding documents and evaluate proposals', ar: 'إعداد وثائق المناقصات وتقييم العروض' },
      { en: 'Ensure compliance with procurement policy', ar: 'ضمان الامتثال لسياسة المشتريات' },
    ],
    qualifications: [
      { en: '5+ years in institutional procurement', ar: '5 سنوات خبرة أو أكثر في المشتريات المؤسسية' },
    ],
  },
];

export const careerBenefits = [
  { icon: 'HeartHandshake', titleKey: 'careers.benefit.health', descKey: 'careers.benefit.healthDesc' },
  { icon: 'GraduationCap', titleKey: 'careers.benefit.learning', descKey: 'careers.benefit.learningDesc' },
  { icon: 'Globe2', titleKey: 'careers.benefit.mobility', descKey: 'careers.benefit.mobilityDesc' },
  { icon: 'PiggyBank', titleKey: 'careers.benefit.pension', descKey: 'careers.benefit.pensionDesc' },
  { icon: 'Users', titleKey: 'careers.benefit.diversity', descKey: 'careers.benefit.diversityDesc' },
  { icon: 'Clock', titleKey: 'careers.benefit.balance', descKey: 'careers.benefit.balanceDesc' },
];
