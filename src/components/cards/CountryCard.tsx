import type { Country } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { formatUSD } from '../../utils/format';
import { regionLabels } from '../../data/countries';

export default function CountryCard({ country, onView }: { country: Country; onView: (country: Country) => void }) {
  const { tx, t, lang } = useLanguage();

  return (
    <button
      onClick={() => onView(country)}
      className="group flex flex-col gap-3 rounded-2xl border border-navy-100 bg-white p-5 text-start shadow-card transition-shadow hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-800"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-800 text-sm font-bold text-white">
          {country.code.slice(0, 2)}
        </div>
        <div>
          <h3 className="font-bold text-navy-900 group-hover:text-emerald-700">{tx(country.name)}</h3>
          <p className="text-xs text-navy-500">{regionLabels[country.region][lang]}</p>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <dt className="text-navy-400">{t('countriesPage.approvedProjects')}</dt>
          <dd className="font-semibold text-navy-800">{country.approvedProjects}</dd>
        </div>
        <div>
          <dt className="text-navy-400">{t('countriesPage.totalFinancing')}</dt>
          <dd className="font-semibold text-navy-800">{formatUSD(country.totalFinancingUSD, lang)}</dd>
        </div>
      </dl>
    </button>
  );
}
