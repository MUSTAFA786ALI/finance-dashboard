export const mockTransactions = [
  { id: 1, date: '2024-04-01', amount: 2500, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 2, date: '2024-04-02', amount: 45, category: 'Groceries', type: 'expense', description: 'Weekly groceries' },
  { id: 3, date: '2024-04-03', amount: 1200, category: 'Rent', type: 'expense', description: 'Monthly rent' },
  { id: 4, date: '2024-04-05', amount: 75, category: 'Entertainment', type: 'expense', description: 'Movie tickets' },
  { id: 5, date: '2024-04-06', amount: 150, category: 'Utilities', type: 'expense', description: 'Electric bill' },
  { id: 6, date: '2024-04-08', amount: 500, category: 'Investment', type: 'income', description: 'Dividend payment' },
  { id: 7, date: '2024-04-10', amount: 85, category: 'Dining', type: 'expense', description: 'Restaurant' },
  { id: 8, date: '2024-04-12', amount: 200, category: 'Shopping', type: 'expense', description: 'Clothing' },
  { id: 9, date: '2024-04-15', amount: 2500, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 10, date: '2024-04-17', amount: 120, category: 'Transport', type: 'expense', description: 'Gas' },
  { id: 11, date: '2024-04-20', amount: 60, category: 'Groceries', type: 'expense', description: 'Weekly groceries' },
  { id: 12, date: '2024-04-22', amount: 300, category: 'Entertainment', type: 'expense', description: 'Concert tickets' },
  { id: 13, date: '2024-04-25', amount: 1000, category: 'Investment', type: 'income', description: 'Bonus' },
  { id: 14, date: '2024-04-28', amount: 50, category: 'Dining', type: 'expense', description: 'Coffee shop' },
];

export const categories = [
  'Salary',
  'Rent',
  'Utilities',
  'Groceries',
  'Dining',
  'Entertainment',
  'Shopping',
  'Transport',
  'Investment',
  'Other'
];

export const getChartData = (transactions) => {
  const groupedByDate = {};
  
  transactions.forEach(t => {
    const date = t.date;
    if (!groupedByDate[date]) {
      groupedByDate[date] = { date, income: 0, expense: 0, balance: 0 };
    }
    if (t.type === 'income') {
      groupedByDate[date].income += t.amount;
    } else {
      groupedByDate[date].expense += t.amount;
    }
  });

  let runningBalance = 0;
  return Object.values(groupedByDate)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map(item => {
      runningBalance += item.income - item.expense;
      return { ...item, balance: runningBalance };
    });
};

export const getSpendingByCategory = (transactions) => {
  const spending = {};
  
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      spending[t.category] = (spending[t.category] || 0) + t.amount;
    });

  return Object.entries(spending)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};
