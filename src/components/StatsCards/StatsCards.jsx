import { useMemo, memo } from 'react';
import './StatsCards.css';

const CARD_CONFIG = [
  { key: 'total', label: 'Total employees', valueKey: 'length' },
  { key: 'departments', label: 'Departments', valueKey: 'departments' },
  { key: 'active', label: 'Active', valueKey: 'active' },
  { key: 'avgRating', label: 'Avg. rating', valueKey: 'avgRating', decimals: 1 },
];

function deriveStats(employees) {
  if (!employees?.length) {
    return { length: 0, departments: 0, active: 0, avgRating: 0 };
  }
  const deps = new Set(employees.map((e) => e.department));
  const active = employees.filter((e) => e.isActive).length;
  const sumRating = employees.reduce((acc, e) => acc + (e.performanceRating ?? 0), 0);
  const avgRating = sumRating / employees.length;
  return {
    length: employees.length,
    departments: deps.size,
    active,
    avgRating,
  };
}

export const StatsCards = memo(function StatsCards({ employees = [] }) {
  const stats = useMemo(() => deriveStats(employees), [employees]);

  return (
    <section className="stats-cards" aria-label="Summary statistics">
      {CARD_CONFIG.map(({ key, label, valueKey, decimals }) => {
        let value = stats[valueKey];
        if (typeof value === 'number' && decimals != null) {
          value = value.toFixed(decimals);
        }
        return (
          <div key={key} className="stats-card">
            <span className="stats-card__label">{label}</span>
            <span className="stats-card__value">{value}</span>
          </div>
        );
      })}
    </section>
  );
});
