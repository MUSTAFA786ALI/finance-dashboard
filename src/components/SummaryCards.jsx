import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { StatsCard } from './StatsCard';

export const SummaryCards = () => {
  const { transactions } = useDashboard();

  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  const previousIncome = transactions
    .filter(t => t.type === 'income' && t.date < new Date().toISOString().split('T')[0])
    .reduce((sum, t) => sum + t.amount, 0);

  const cards = [
    {
      label: 'Total Balance',
      value: `$${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300',
      trend: balance > 0 ? { positive: true, value: 'Positive' } : { positive: false, value: 'Negative' },
    },
    {
      label: 'Total Income',
      value: `$${income.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      icon: TrendingUp,
      color: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300',
      trend: { positive: true, value: 'Steady' },
    },
    {
      label: 'Total Expenses',
      value: `$${expenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      icon: TrendingDown,
      color: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300',
      trend: { positive: false, value: 'Track it' },
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, idx) => (
        <StatsCard
          key={idx}
          label={card.label}
          value={card.value}
          icon={card.icon}
          color={card.color}
          trend={card.trend}
        />
      ))}
    </div>
  );
};
