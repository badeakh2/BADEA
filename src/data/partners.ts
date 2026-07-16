import type { Partner, CaseStudy } from '../types';

// Mock partner directory — sample names for demonstration purposes only.
export const partners: Partner[] = [
  { id: 'p1', name: 'Regional Infrastructure Bank', type: 'development-bank', initials: 'RIB' },
  { id: 'p2', name: 'Continental Development Fund', type: 'development-bank', initials: 'CDF' },
  { id: 'p3', name: 'United Nations Development Programme', type: 'un-agency', initials: 'UNDP' },
  { id: 'p4', name: 'Global Environment Facility', type: 'un-agency', initials: 'GEF' },
  { id: 'p5', name: 'Ministry of International Cooperation', type: 'government', initials: 'MIC' },
  { id: 'p6', name: 'Pan-African Trade Council', type: 'regional-org', initials: 'PATC' },
  { id: 'p7', name: 'Arab Coordination Group', type: 'regional-org', initials: 'ACG' },
  { id: 'p8', name: 'Meridian Private Equity Partners', type: 'private-sector', initials: 'MPE' },
  { id: 'p9', name: 'Sahel Resilience Alliance', type: 'civil-society', initials: 'SRA' },
  { id: 'p10', name: 'Institute for Infrastructure Engineering', type: 'technical', initials: 'IIE' },
  { id: 'p11', name: 'Continental Export-Import Bank', type: 'financial', initials: 'CEIB' },
  { id: 'p12', name: 'Women in Development Finance Network', type: 'civil-society', initials: 'WDFN' },
];

export const partnerTypeLabels: Record<string, { en: string; ar: string }> = {
  government: { en: 'Governments', ar: 'الحكومات' },
  'regional-org': { en: 'Regional Organizations', ar: 'المنظمات الإقليمية' },
  'development-bank': { en: 'Development Banks', ar: 'بنوك التنمية' },
  'un-agency': { en: 'UN Agencies', ar: 'وكالات الأمم المتحدة' },
  'private-sector': { en: 'Private Sector', ar: 'القطاع الخاص' },
  'civil-society': { en: 'Civil Society', ar: 'المجتمع المدني' },
  technical: { en: 'Technical Partners', ar: 'الشركاء الفنيون' },
  financial: { en: 'Financial Partners', ar: 'الشركاء الماليون' },
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'cs-001',
    title: { en: 'Co-Financing the Atlas Solar Corridor', ar: 'التمويل المشترك لممر أطلس الشمسي' },
    countryCode: 'MAR',
    summary: { en: 'A joint platform with two regional partners mobilized $140M for utility-scale solar power.', ar: 'حشدت منصة مشتركة مع شريكين إقليميين 140 مليون دولار لطاقة شمسية على نطاق المرافق.' },
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'cs-002',
    title: { en: 'UN Agency Partnership on Maternal Health', ar: 'شراكة وكالة أممية بشأن صحة الأمومة' },
    countryCode: 'SDN',
    summary: { en: 'Joint grant financing upgraded 60 primary health centers across Sudan.', ar: 'موّل منحة مشتركة تحديث 60 مركزاً صحياً أولياً في جميع أنحاء السودان.' },
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'cs-003',
    title: { en: 'Private-Equity Co-Investment in Trade Logistics', ar: 'استثمار مشترك مع أسهم خاصة في الخدمات اللوجستية التجارية' },
    countryCode: 'SEN',
    summary: { en: 'A blended-finance structure de-risked private capital for port modernization.', ar: 'قللت هيكلة التمويل المختلط من مخاطر رأس المال الخاص لتحديث الموانئ.' },
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=70',
  },
];
