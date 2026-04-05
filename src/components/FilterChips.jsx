import React from 'react';
import { X } from 'lucide-react';

export const FilterChips = ({ filters, onRemoveFilter, onResetAll, hasFilters }) => {
  if (!hasFilters) return null;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Filters:</span>
      
      {filters.category !== 'all' && (
        <div className="flex items-center gap-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-sm font-medium">
          <span>📁 {filters.category}</span>
          <button
            onClick={() => onRemoveFilter('category')}
            className="hover:opacity-70 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      
      {filters.type !== 'all' && (
        <div className="flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium">
          <span>🏷️ {filters.type.charAt(0).toUpperCase() + filters.type.slice(1)}</span>
          <button
            onClick={() => onRemoveFilter('type')}
            className="hover:opacity-70 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      
      {filters.searchTerm && (
        <div className="flex items-center gap-2 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full text-sm font-medium">
          <span>🔍 "{filters.searchTerm}"</span>
          <button
            onClick={() => onRemoveFilter('searchTerm')}
            className="hover:opacity-70 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      
      <button
        onClick={onResetAll}
        className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-sm font-medium ml-auto transition-colors"
      >
        Clear All
      </button>
    </div>
  );
};
