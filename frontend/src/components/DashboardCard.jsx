import React from 'react';

const DashboardCard = ({
  title,
  value,
  icon: Icon,
  variant = 'indigo',
  subtitle,
  onClick,
}) => {
  const variantStyles = {
    indigo: { bg: 'bg-white', border: 'border-indigo-100', iconBg: 'bg-indigo-50 text-indigo-600', hover: 'hover:border-indigo-200' },
    blue: { bg: 'bg-white', border: 'border-blue-100', iconBg: 'bg-blue-50 text-blue-600', hover: 'hover:border-blue-200' },
    amber: { bg: 'bg-white', border: 'border-amber-100', iconBg: 'bg-amber-50 text-amber-600', hover: 'hover:border-amber-200' },
    emerald: { bg: 'bg-white', border: 'border-emerald-100', iconBg: 'bg-emerald-50 text-emerald-600', hover: 'hover:border-emerald-200' },
    rose: { bg: 'bg-white', border: 'border-rose-100', iconBg: 'bg-rose-50 text-rose-600', hover: 'hover:border-rose-200' },
  }[variant] || { bg: 'bg-white', border: 'border-slate-100', iconBg: 'bg-slate-50 text-slate-600', hover: 'hover:border-slate-200' };

  return (
    <div
      onClick={onClick}
      className={`${variantStyles.bg} p-5 rounded-2xl border ${variantStyles.border} ${variantStyles.hover} shadow-xs transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {value}
          </h3>
        </div>
        {Icon && (
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${variantStyles.iconBg}`}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>

      {subtitle && (
        <p className="mt-3 text-xs text-slate-500 font-medium">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default DashboardCard;
