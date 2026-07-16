import { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import { Landmark, Building2, Globe2, Sprout, HeartPulse, Leaf, Users } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import StatCard from '../cards/StatCard';
import ChartCard from '../charts/ChartCard';
import Select from '../common/Select';
import { useLanguage } from '../../context/LanguageContext';
import { dashboardData } from '../../data/dashboard';
import { regionLabels, countries } from '../../data/countries';
import { formatUSD } from '../../utils/format';

const SECTOR_COLORS = ['#24456a', '#279568', '#d7a936', '#4f76a1', '#6cc7a0', '#a37522', '#12233a', '#9fdcc1', '#7f9dc0'];

export default function ImpactDashboard() {
  const { t, lang } = useLanguage();
  const [yearFrom, setYearFrom] = useState('all');
  const [region, setRegion] = useState('all');

  const trendData = useMemo(() => {
    if (yearFrom === 'all') return dashboardData.yearlyTrend;
    const from = Number(yearFrom);
    return dashboardData.yearlyTrend.filter((d) => d.year >= from);
  }, [yearFrom]);

  const activeCountriesCount = useMemo(() => {
    if (region === 'all') return dashboardData.activeCountries;
    return countries.filter((c) => c.region === region).length;
  }, [region]);

  const sectorData = dashboardData.sectorDistribution.map((s) => ({
    name: t(`sectorLabels.${s.sector}`),
    amount: s.amount,
    projects: s.projects,
  }));

  const secondaryStats = [
    { icon: Landmark, value: dashboardData.publicSectorFinancing, label: t('dashboard.publicSector') },
    { icon: Building2, value: dashboardData.privateSectorFinancing, label: t('dashboard.privateSector') },
    { icon: Globe2, value: dashboardData.infrastructureFinancing, label: t('dashboard.infrastructure') },
    { icon: Sprout, value: dashboardData.agricultureFinancing, label: t('dashboard.agriculture') },
    { icon: HeartPulse, value: dashboardData.healthEducationFinancing, label: t('dashboard.healthEducation') },
    { icon: Leaf, value: dashboardData.climateFinancing, label: t('dashboard.climate') },
  ];

  return (
    <section className="bg-navy-50/60 py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={t('dashboard.eyebrow')} title={t('dashboard.title')} body={t('dashboard.body')} />
          <div className="flex flex-wrap gap-3">
            <div className="w-40">
              <Select
                value={yearFrom}
                onChange={setYearFrom}
                ariaLabel={t('common.year')}
                options={[
                  { value: 'all', label: t('common.allYears') },
                  { value: '2020', label: '2020+' },
                  { value: '2023', label: '2023+' },
                ]}
              />
            </div>
            <div className="w-44">
              <Select
                value={region}
                onChange={setRegion}
                ariaLabel={t('common.region')}
                options={[
                  { value: 'all', label: t('common.allRegions') },
                  ...Object.entries(regionLabels).map(([key, val]) => ({ value: key, label: val[lang] })),
                ]}
              />
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <StatCard value={dashboardData.totalFinancingApproved / 1e9} decimals={1} prefix="$" suffix="B" label={t('dashboard.eyebrow')} />
          <StatCard value={dashboardData.fundedProjects} suffix="+" label={t('stats.activeProjects')} />
          <StatCard value={activeCountriesCount} label={t('stats.countries')} icon={<Users size={22} />} />
          <StatCard value={dashboardData.directBeneficiaries / 1e6} decimals={1} suffix="M+" label={t('dashboard.directBeneficiaries')} />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {secondaryStats.map((s) => (
            <StatCard key={s.label} value={s.value / 1e6} decimals={0} prefix="$" suffix="M" label={s.label} icon={<s.icon size={20} />} />
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ChartCard title={t('dashboard.trendTitle')}>
            <ResponsiveContainer width="100%" height={280} minWidth={320}>
              <LineChart data={trendData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} stroke="#7f9dc0" />
                <YAxis tick={{ fontSize: 12 }} stroke="#7f9dc0" />
                <Tooltip formatter={(v) => `$${v}M`} contentStyle={{ borderRadius: 12, border: '1px solid #d6e0ec' }} />
                <Legend />
                <Line type="monotone" dataKey="publicSector" name={t('dashboard.publicSector')} stroke="#24456a" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="privateSector" name={t('dashboard.privateSector')} stroke="#279568" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title={t('dashboard.sectorTitle')}>
            <ResponsiveContainer width="100%" height={280} minWidth={320}>
              <BarChart data={sectorData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#7f9dc0" interval={0} angle={-30} textAnchor="end" height={70} />
                <YAxis tick={{ fontSize: 12 }} stroke="#7f9dc0" />
                <Tooltip formatter={(v) => `$${v}M`} contentStyle={{ borderRadius: 12, border: '1px solid #d6e0ec' }} />
                <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                  {sectorData.map((_, i) => (
                    <Cell key={i} fill={SECTOR_COLORS[i % SECTOR_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title={t('dashboard.distributionTitle')}>
            <ResponsiveContainer width="100%" height={280} minWidth={260}>
              <PieChart>
                <Pie
                  data={[
                    { name: t('dashboard.publicSector'), value: dashboardData.publicSectorFinancing },
                    { name: t('dashboard.privateSector'), value: dashboardData.privateSectorFinancing },
                  ]}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={3}
                >
                  <Cell fill="#24456a" />
                  <Cell fill="#279568" />
                </Pie>
                <Tooltip formatter={(v) => formatUSD(Number(v), lang)} contentStyle={{ borderRadius: 12, border: '1px solid #d6e0ec' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </section>
  );
}
