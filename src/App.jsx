import React from 'react';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { BalanceTrendChart } from './components/BalanceTrendChart';
import { SpendingBreakdownChart } from './components/SpendingBreakdownChart';
import { TransactionFilters } from './components/TransactionFilters';
import { TransactionsList } from './components/TransactionsList';
import { InsightsSection } from './components/InsightsSection';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Overview Section */}
        <section className="mb-8">
          <SummaryCards />
        </section>

        {/* Charts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <BalanceTrendChart />
          <SpendingBreakdownChart />
        </section>

        {/* Insights Section */}
        <section className="mb-8">
          <InsightsSection />
        </section>

        {/* Transactions Section */}
        <section>
          <TransactionFilters />
          <TransactionsList />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-slate-600 dark:text-slate-400">
          <p>💰 Finance Dashboard © 2024 | Built with React + Tailwind CSS ✨</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
