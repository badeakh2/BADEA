import type { DashboardData, ImpactStat } from '../types';

// Mock institutional statistics — sample figures for demonstration purposes only.
export const dashboardData: DashboardData = {
  totalFinancingApproved: 12400000000,
  fundedProjects: 486,
  activeCountries: 44,
  publicSectorFinancing: 8200000000,
  privateSectorFinancing: 4200000000,
  infrastructureFinancing: 3900000000,
  agricultureFinancing: 2100000000,
  healthEducationFinancing: 1850000000,
  climateFinancing: 1650000000,
  directBeneficiaries: 62000000,
  indirectBeneficiaries: 148000000,
  yearlyTrend: [
    { year: 2016, publicSector: 420, privateSector: 180, total: 600 },
    { year: 2017, publicSector: 480, privateSector: 210, total: 690 },
    { year: 2018, publicSector: 520, privateSector: 260, total: 780 },
    { year: 2019, publicSector: 560, privateSector: 300, total: 860 },
    { year: 2020, publicSector: 510, privateSector: 270, total: 780 },
    { year: 2021, publicSector: 610, privateSector: 340, total: 950 },
    { year: 2022, publicSector: 680, privateSector: 410, total: 1090 },
    { year: 2023, publicSector: 740, privateSector: 470, total: 1210 },
    { year: 2024, publicSector: 790, privateSector: 520, total: 1310 },
    { year: 2025, publicSector: 830, privateSector: 560, total: 1390 },
  ],
  sectorDistribution: [
    { sector: 'infrastructure', amount: 3900, projects: 128 },
    { sector: 'agriculture', amount: 2100, projects: 94 },
    { sector: 'energy', amount: 1980, projects: 76 },
    { sector: 'health', amount: 980, projects: 58 },
    { sector: 'education', amount: 870, projects: 52 },
    { sector: 'water', amount: 1150, projects: 61 },
    { sector: 'climate', amount: 1650, projects: 47 },
    { sector: 'digital', amount: 520, projects: 31 },
    { sector: 'private-sector', amount: 1250, projects: 39 },
  ],
};

export const heroStats: ImpactStat[] = [
  { id: 'financing', labelKey: 'stats.totalFinancing', value: 12.4, prefix: '$', suffix: 'B', decimals: 1 },
  { id: 'countries', labelKey: 'stats.countries', value: 44, suffix: '+' },
  { id: 'projects', labelKey: 'stats.activeProjects', value: 486, suffix: '+' },
  { id: 'beneficiaries', labelKey: 'stats.beneficiaries', value: 62, suffix: 'M+' },
];
