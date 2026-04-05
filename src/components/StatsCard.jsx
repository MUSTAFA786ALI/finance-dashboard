import React from 'react';

export const StatsCard = ({ 
  label, 
  value, 
  icon: Icon, 
  color = 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300',
  suffix = '',
  trend = null,
  onClick = null
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all ${
        onClick ? 'cursor-pointer hover:border-primary dark:hover:border-primary' : ''
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
            {value}
            {suffix && <span className="text-lg text-slate-500 dark:text-slate-400 ml-1">{suffix}</span>}
          </p>
          {trend && (
            <p className={`text-xs font-medium mt-2 ${
              trend.positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {trend.positive ? '↑' : '↓'} {trend.value}
            </p>
          )}
        </div>
        {Icon && (
          <div className={`p-3 rounded-lg ${color}`}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>
    </div>
  );
};
