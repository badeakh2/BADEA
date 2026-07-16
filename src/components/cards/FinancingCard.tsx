import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import type { FinancingInstrument } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

export default function FinancingCard({ instrument }: { instrument: FinancingInstrument }) {
  const { tx, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[instrument.icon] ?? Icons.Landmark;

  return (
    <div className="rounded-2xl border border-navy-100 bg-white shadow-card transition-shadow hover:shadow-elevated">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-start gap-4 p-5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy-800 rounded-2xl"
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
          <Icon size={22} aria-hidden="true" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-navy-900">{tx(instrument.name)}</h3>
          <p className="mt-1 text-sm text-navy-600">{tx(instrument.typicalPurpose)}</p>
        </div>
        <ChevronDown size={20} className={`mt-1 shrink-0 text-navy-400 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <div className="space-y-4 border-t border-navy-100 px-5 py-5 text-sm">
          <div>
            <p className="font-semibold text-navy-800">{t('financing.targetBeneficiary')}</p>
            <p className="text-navy-600">{tx(instrument.targetBeneficiary)}</p>
          </div>
          <div>
            <p className="font-semibold text-navy-800">{t('financing.features')}</p>
            <ul className="mt-1 list-inside list-disc text-navy-600 space-y-1">
              {instrument.features.map((f, i) => (
                <li key={i}>{tx(f)}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-navy-800">{t('financing.eligibleSectors')}</p>
            <div className="mt-1 flex flex-wrap gap-2">
              {instrument.eligibleSectors.map((s) => (
                <span key={s} className="rounded-full bg-navy-50 px-3 py-1 text-xs font-medium text-navy-600">
                  {t(`sectorLabels.${s}`)}
                </span>
              ))}
            </div>
          </div>
          <Link to="/contact" className="inline-block font-semibold text-emerald-700 hover:underline">
            {t('financing.inquire')} →
          </Link>
        </div>
      )}
    </div>
  );
}
