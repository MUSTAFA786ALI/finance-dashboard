import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { categories } from '../data/mockData';
import { Search } from 'lucide-react';
import { FilterChips } from './FilterChips';

export const TransactionFilters = () => {
  const { filters, setFilters } = useDashboard();

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value,
    }));
  };

  const handleRemoveFilter = (filterName) => {
    if (filterName === 'category') {
      setFilters(prev => ({ ...prev, category: 'all' }));
    } else if (filterName === 'type') {
      setFilters(prev => ({ ...prev, type: 'all' }));
    } else if (filterName === 'searchTerm') {
      setFilters(prev => ({ ...prev, searchTerm: '' }));
    }
  };

  const handleResetAll = () => {
    setFilters({
      category: 'all',
      type: 'all',
      searchTerm: '',
    });
  };

  const isFiltered = filters.category !== 'all' || filters.type !== 'all' || filters.searchTerm !== '';

  return (
    <>
      {/* Filter Controls */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700 mb-4">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">🔍 Filter Transactions</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search description..."
              value={filters.searchTerm}
              onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Category Filter */}
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary font-medium"
          >
            <option value="all">📁 All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Type Filter */}
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
            className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary font-medium"
          >
            <option value="all">🏷️ All Types</option>
            <option value="income">📈 Income</option>
            <option value="expense">📉 Expense</option>
          </select>
        </div>
      </div>

      {/* Filter Chips */}
      {isFiltered && (
        <FilterChips
          filters={filters}
          onRemoveFilter={handleRemoveFilter}
          onResetAll={handleResetAll}
          hasFilters={isFiltered}
        />
      )}
    </>
  );
};
