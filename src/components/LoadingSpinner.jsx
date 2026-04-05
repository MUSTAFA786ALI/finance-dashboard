import React from 'react';

export const LoadingSpinner = ({ message = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-12 h-12 mb-4">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary rounded-full animate-spin"></div>
        <div className="absolute inset-1 bg-white dark:bg-slate-800 rounded-full"></div>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">{message}</p>
    </div>
  );
};
