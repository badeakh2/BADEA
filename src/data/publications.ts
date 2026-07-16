import type { Publication } from '../types';

// Mock knowledge-center library — sample records with placeholder download targets.
export const publications: Publication[] = [
  { id: 'pub-001', title: { en: 'Annual Report 2025', ar: 'التقرير السنوي 2025' }, category: 'annual-report', year: 2025, language: 'both', fileType: 'pdf', fileSizeKB: 8400, featured: true, summary: { en: 'A comprehensive review of financing operations, development impact, and financial performance.', ar: 'مراجعة شاملة لعمليات التمويل والأثر التنموي والأداء المالي.' } },
  { id: 'pub-002', title: { en: 'Consolidated Financial Statements FY2025', ar: 'البيانات المالية الموحدة للسنة المالية 2025' }, category: 'financial-statement', year: 2025, language: 'en', fileType: 'pdf', fileSizeKB: 3200, summary: { en: 'Audited financial statements and independent auditor opinion.', ar: 'البيانات المالية المدققة ورأي مدقق الحسابات المستقل.' } },
  { id: 'pub-003', title: { en: 'Project Evaluation: Regional Transport Corridors', ar: 'تقييم المشروع: ممرات النقل الإقليمية' }, category: 'evaluation-report', year: 2024, language: 'en', fileType: 'pdf', fileSizeKB: 2100, summary: { en: 'Independent evaluation of transport-sector development outcomes.', ar: 'تقييم مستقل لنتائج التنمية في قطاع النقل.' } },
  { id: 'pub-004', title: { en: 'Strategic Framework 2026–2030', ar: 'الإطار الاستراتيجي 2026-2030' }, category: 'strategy', year: 2025, language: 'both', fileType: 'pdf', fileSizeKB: 5100, featured: true, summary: { en: 'Institutional priorities and financing targets for the next strategy cycle.', ar: 'الأولويات المؤسسية وأهداف التمويل لدورة الاستراتيجية القادمة.' } },
  { id: 'pub-005', title: { en: 'Research Paper: Climate Finance in Fragile States', ar: 'ورقة بحثية: التمويل المناخي في الدول الهشة' }, category: 'research', year: 2024, language: 'en', fileType: 'pdf', fileSizeKB: 1450, summary: { en: 'Analysis of climate-finance delivery mechanisms in fragile and conflict-affected contexts.', ar: 'تحليل آليات تقديم التمويل المناخي في السياقات الهشة والمتأثرة بالنزاعات.' } },
  { id: 'pub-006', title: { en: 'Environmental and Social Safeguards Policy', ar: 'سياسة الضمانات البيئية والاجتماعية' }, category: 'policy', year: 2023, language: 'both', fileType: 'pdf', fileSizeKB: 980, summary: { en: 'Standards governing environmental and social risk management across operations.', ar: 'المعايير الناظمة لإدارة المخاطر البيئية والاجتماعية عبر العمليات.' } },
  { id: 'pub-007', title: { en: 'Procurement Notice: Regional Energy Advisory Services', ar: 'إشعار مشتريات: خدمات استشارية إقليمية للطاقة' }, category: 'procurement-notice', year: 2026, language: 'en', fileType: 'pdf', fileSizeKB: 320, summary: { en: 'Request for expressions of interest for advisory services.', ar: 'طلب إبداء اهتمام للحصول على خدمات استشارية.' } },
  { id: 'pub-008', title: { en: 'Resettlement Policy Framework', ar: 'إطار سياسة إعادة التوطين' }, category: 'esg-document', year: 2023, language: 'both', fileType: 'pdf', fileSizeKB: 760, summary: { en: 'Framework guiding involuntary resettlement processes in financed projects.', ar: 'إطار يوجه عمليات إعادة التوطين غير الطوعي في المشاريع الممولة.' } },
  { id: 'pub-009', title: { en: 'Country Portfolio Review: Kenya', ar: 'مراجعة المحفظة القطرية: كينيا' }, category: 'country-report', year: 2024, language: 'en', fileType: 'pdf', fileSizeKB: 1680, summary: { en: 'Overview of active and completed operations in Kenya.', ar: 'نظرة عامة على العمليات النشطة والمكتملة في كينيا.' } },
  { id: 'pub-010', title: { en: 'Sector Report: Digital Financial Inclusion', ar: 'تقرير قطاعي: الشمول المالي الرقمي' }, category: 'sector-report', year: 2024, language: 'both', fileType: 'pdf', fileSizeKB: 2050, summary: { en: 'Trends and financing opportunities in digital financial services.', ar: 'الاتجاهات وفرص التمويل في الخدمات المالية الرقمية.' } },
  { id: 'pub-011', title: { en: 'Annual Report 2024', ar: 'التقرير السنوي 2024' }, category: 'annual-report', year: 2024, language: 'both', fileType: 'pdf', fileSizeKB: 8100, summary: { en: 'Financing operations, development impact, and financial performance for 2024.', ar: 'عمليات التمويل والأثر التنموي والأداء المالي لعام 2024.' } },
  { id: 'pub-012', title: { en: 'Gender Equality Action Plan', ar: 'خطة عمل المساواة بين الجنسين' }, category: 'policy', year: 2023, language: 'both', fileType: 'pdf', fileSizeKB: 890, summary: { en: 'Institutional commitments and targets on gender-responsive financing.', ar: 'الالتزامات المؤسسية والأهداف المتعلقة بالتمويل المراعي للنوع الاجتماعي.' } },
  { id: 'pub-013', title: { en: 'Vendor Registration Guidelines', ar: 'دليل تسجيل الموردين' }, category: 'procurement-notice', year: 2025, language: 'en', fileType: 'docx', fileSizeKB: 210, summary: { en: 'Requirements and process for supplier and consultant registration.', ar: 'المتطلبات وإجراءات تسجيل الموردين والاستشاريين.' } },
  { id: 'pub-014', title: { en: 'Financial Statements FY2024', ar: 'البيانات المالية للسنة المالية 2024' }, category: 'financial-statement', year: 2024, language: 'en', fileType: 'xlsx', fileSizeKB: 640, summary: { en: 'Detailed financial statements dataset for FY2024.', ar: 'مجموعة بيانات مالية تفصيلية للسنة المالية 2024.' } },
];

export const publicationCategoryLabels: Record<string, { en: string; ar: string }> = {
  'annual-report': { en: 'Annual Reports', ar: 'التقارير السنوية' },
  'financial-statement': { en: 'Financial Statements', ar: 'البيانات المالية' },
  'evaluation-report': { en: 'Evaluation Reports', ar: 'تقارير التقييم' },
  strategy: { en: 'Strategy Documents', ar: 'وثائق الاستراتيجية' },
  research: { en: 'Research Papers', ar: 'الأوراق البحثية' },
  policy: { en: 'Policies & Guidelines', ar: 'السياسات والأدلة' },
  'procurement-notice': { en: 'Procurement Notices', ar: 'إشعارات المشتريات' },
  'esg-document': { en: 'Environmental & Social Documents', ar: 'الوثائق البيئية والاجتماعية' },
  'country-report': { en: 'Country Reports', ar: 'التقارير القطرية' },
  'sector-report': { en: 'Sector Reports', ar: 'التقارير القطاعية' },
};
