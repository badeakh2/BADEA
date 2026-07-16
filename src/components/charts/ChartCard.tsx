import type { ReactNode } from 'react';

export default function ChartCard({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5 sm:p-6 shadow-card">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-base sm:text-lg font-bold text-navy-900">{title}</h3>
        {action}
      </div>
      <div className="w-full overflow-x-auto">{children}</div>
    </div>
  );
}
