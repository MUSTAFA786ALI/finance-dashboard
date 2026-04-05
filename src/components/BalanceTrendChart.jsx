import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useDashboard } from '../context/DashboardContext';
import { getChartData } from '../data/mockData';

export const BalanceTrendChart = () => {
  const { transactions, darkMode } = useDashboard();
  const data = getChartData(transactions);

  const textColor = darkMode ? '#cbd5e1' : '#475569';
  const gridColor = darkMode ? '#334155' : '#e2e8f0';

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Balance Trend</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis 
            dataKey="date" 
            tick={{ fill: textColor, fontSize: 12 }}
            stroke={textColor}
          />
          <YAxis 
            tick={{ fill: textColor, fontSize: 12 }}
            stroke={textColor}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: darkMode ? '#1e293b' : '#ffffff',
              border: `1px solid ${darkMode ? '#475569' : '#e2e8f0'}`,
              borderRadius: '8px',
              color: textColor,
            }}
            formatter={(value) => `$${value.toFixed(2)}`}
          />
          <Legend wrapperStyle={{ color: textColor }} />
          <Line 
            type="monotone" 
            dataKey="balance" 
            stroke="#6366f1" 
            strokeWidth={2}
            dot={{ fill: '#6366f1', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
