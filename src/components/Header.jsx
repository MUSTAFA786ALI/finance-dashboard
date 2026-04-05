import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Sun, Moon, Shield, Eye } from 'lucide-react';

export const Header = () => {
  const { role, setRole, darkMode, setDarkMode } = useDashboard();

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          {/* Left Section - Logo & Title */}
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-primary">💰 Finance Dashboard</h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Manage your finances with ease</p>
          </div>
          
          {/* Right Section - Controls */}
          <div className="flex items-center justify-end gap-3 sm:gap-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              title="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600" />
              )}
            </button>

            {/* Divider */}
            <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>

            {/* Role Selector */}
            <div className="flex items-center gap-2 sm:gap-3">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="px-3 sm:px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium text-sm hover:border-primary dark:hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-slate-900 transition-all"
              >
                <option value="viewer">👁️ Viewer</option>
                <option value="admin">⚙️ Admin</option>
              </select>
              
              {/* Role Badge */}
              <div className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                role === 'admin'
                  ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300'
                  : 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
              }`}>
                {role === 'admin' ? (
                  <>
                    <Shield className="w-3.5 h-3.5" />
                    <span>Admin</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Viewer</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
