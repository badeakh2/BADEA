// Centralized type definitions for all mock data structures.
// Designed so each shape can be swapped for a live API response later
// without changing consuming components.

export type Sector =
  | 'infrastructure'
  | 'energy'
  | 'water'
  | 'agriculture'
  | 'health'
  | 'education'
  | 'digital'
  | 'private-sector'
  | 'climate';

export type Region = 'north-africa' | 'west-africa' | 'east-africa' | 'central-africa' | 'southern-africa' | 'arab-states';

export type ProjectStatus = 'active' | 'completed' | 'pipeline' | 'under-review';

export type FinancingType =
  | 'sovereign-loan'
  | 'private-sector'
  | 'line-of-credit'
  | 'trade-finance'
  | 'technical-assistance'
  | 'grant'
  | 'co-financing'
  | 'ppp'
  | 'capacity-building';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ImpactStat {
  id: string;
  labelKey: string;
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export interface YearlyFinancing {
  year: number;
  publicSector: number;
  privateSector: number;
  total: number;
}

export interface SectorFinancing {
  sector: Sector;
  amount: number;
  projects: number;
}

export interface DashboardData {
  totalFinancingApproved: number;
  fundedProjects: number;
  activeCountries: number;
  publicSectorFinancing: number;
  privateSectorFinancing: number;
  infrastructureFinancing: number;
  agricultureFinancing: number;
  healthEducationFinancing: number;
  climateFinancing: number;
  directBeneficiaries: number;
  indirectBeneficiaries: number;
  yearlyTrend: YearlyFinancing[];
  sectorDistribution: SectorFinancing[];
}

export interface Project {
  id: string;
  title: LocalizedText;
  countryCode: string;
  sector: Sector;
  financingAmountUSD: number;
  approvalDate: string;
  startDate: string;
  expectedCompletionDate: string;
  status: ProjectStatus;
  financingType: FinancingType;
  objectives: LocalizedText;
  expectedImpact: LocalizedText;
  beneficiaries: number;
  implementingOrganization: LocalizedText;
  progress: number;
  summary: LocalizedText;
  image: string;
}

export interface Country {
  code: string;
  name: LocalizedText;
  region: Region;
  memberSince: number;
  capital: LocalizedText;
  approvedProjects: number;
  totalFinancingUSD: number;
  primarySectors: Sector[];
  profile: LocalizedText;
  x: number; // position on schematic map, 0-100
  y: number; // position on schematic map, 0-100
}

export interface SectorInfo {
  id: Sector;
  name: LocalizedText;
  description: LocalizedText;
  stat: LocalizedText;
  icon: string;
}

export interface FinancingInstrument {
  id: FinancingType;
  name: LocalizedText;
  targetBeneficiary: LocalizedText;
  typicalPurpose: LocalizedText;
  features: LocalizedText[];
  eligibleSectors: Sector[];
  icon: string;
}

export type PublicationCategory =
  | 'annual-report'
  | 'financial-statement'
  | 'evaluation-report'
  | 'strategy'
  | 'research'
  | 'policy'
  | 'procurement-notice'
  | 'esg-document'
  | 'country-report'
  | 'sector-report';

export interface Publication {
  id: string;
  title: LocalizedText;
  category: PublicationCategory;
  year: number;
  language: 'en' | 'ar' | 'both';
  fileType: 'pdf' | 'docx' | 'xlsx';
  fileSizeKB: number;
  featured?: boolean;
  summary: LocalizedText;
}

export type NewsCategory = 'news' | 'press-release' | 'project-announcement' | 'partnership' | 'event' | 'speech';

export interface NewsArticle {
  id: string;
  title: LocalizedText;
  category: NewsCategory;
  date: string;
  summary: LocalizedText;
  body: LocalizedText;
  image: string;
}

export interface EventItem {
  id: string;
  title: LocalizedText;
  date: string;
  location: LocalizedText;
  description: LocalizedText;
  image: string;
}

export type PartnerType = 'government' | 'regional-org' | 'development-bank' | 'un-agency' | 'private-sector' | 'civil-society' | 'technical' | 'financial';

export interface Partner {
  id: string;
  name: string;
  type: PartnerType;
  initials: string;
}

export type ProcurementCategory = 'tender' | 'consulting' | 'vendor-registration';

export interface ProcurementNotice {
  id: string;
  referenceNumber: string;
  title: LocalizedText;
  category: ProcurementCategory;
  countryCode: string;
  publishedDate: string;
  closingDate: string;
  status: 'open' | 'closed' | 'awarded';
  description: LocalizedText;
}

export type JobCategory = 'professional' | 'internship' | 'graduate';

export interface JobVacancy {
  id: string;
  title: LocalizedText;
  category: JobCategory;
  department: LocalizedText;
  location: LocalizedText;
  closingDate: string;
  type: 'full-time' | 'internship' | 'contract';
  description: LocalizedText;
  responsibilities: LocalizedText[];
  qualifications: LocalizedText[];
}

export interface ESGIndicator {
  id: string;
  labelKey: LocalizedText;
  value: number;
  target: number;
  unit: string;
}

export interface SDGGoal {
  id: number;
  name: LocalizedText;
  color: string;
  relatedProjects: number;
}

export interface TimelineMilestone {
  year: number;
  title: LocalizedText;
  description: LocalizedText;
}

export interface CaseStudy {
  id: string;
  title: LocalizedText;
  countryCode: string;
  summary: LocalizedText;
  image: string;
}
