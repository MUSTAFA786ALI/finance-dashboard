import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { getSpendingByCategory } from '../data/mockData';
import { TrendingUp, Target, Calendar } from 'lucide-react';

export const InsightsSection = () => {
  const { transactions } = useDashboard();

  // Highest spending category
  const spendingByCategory = getSpendingByCategory(transactions);
  const highestSpending = spendingByCategory[0];

  // Monthly comparison
  const monthlyData = {};
  transactions.forEach(t => {
    const month = t.date.substring(0, 7); // YYYY-MM
    if (!monthlyData[month]) {
      monthlyData[month] = { income: 0, expense: 0 };
    }
    if (t.type === 'income') {
      monthlyData[month].income += t.amount;
    } else {
      monthlyData[month].expense += t.amount;
    }
  });

  const months = Object.entries(monthlyData).sort();
  const currentMonth = months[months.length - 1];
  const previousMonth = months[months.length - 2];

  const currentMonthExpense = currentMonth ? currentMonth[1].expense : 0;
  const previousMonthExpense = previousMonth ? previousMonth[1].expense : 0;
  const expenseChange = previousMonthExpense
    ? ((currentMonthExpense - previousMonthExpense) / previousMonthExpense * 100).toFixed(1)
    : 0;

  // Average daily spending
  const uniqueDates = [...new Set(transactions.map(t => t.date))].length;
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  const averageDailySpending = uniqueDates > 0 ? (totalExpenses / uniqueDates).toFixed(2) : 0;

  const insights = [
    {
      title: 'Highest Spending Category',
      value: highestSpending ? highestSpending.name : 'N/A',
      amount: highestSpending ? `$${highestSpending.value.toFixed(2)}` : '$0.00',
      icon: Target,
      color: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300',
    },
    {
      title: 'Monthly Expense Change',
      value: expenseChange > 0 ? `↑ ${expenseChange}%` : `↓ ${Math.abs(expenseChange)}%`,
      amount: `vs. last month`,
      icon: TrendingUp,
      color: expenseChange > 0 
        ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300'
        : 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300',
    },
    {
      title: 'Average Daily Spending',
      value: `$${averageDailySpending}`,
      amount: `per day`,
      icon: Calendar,
      color: 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300',
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">💡 Key Insights</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((insight, idx) => {
          const Icon = insight.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-3 rounded-lg ${insight.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{insight.title}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{insight.value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{insight.amount}</p>
            </div>
          );
        })}
      </div>

      {/* Additional Observations */}
      <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Observations</h3>
        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">→</span>
            <span>Total transactions tracked: <strong className="text-slate-900 dark:text-white">{transactions.length}</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">→</span>
            <span>Categories in use: <strong className="text-slate-900 dark:text-white">{spendingByCategory.length}</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">→</span>
            <span>Data tracked for: <strong className="text-slate-900 dark:text-white">{uniqueDates} days</strong></span>
          </li>
        </ul>
      </div>
    </div>
  );
};
