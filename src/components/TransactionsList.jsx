import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { categories } from '../data/mockData';
import { Trash2, Plus } from 'lucide-react';
import { TransactionForm } from './TransactionForm';
import { ConfirmDialog } from './ConfirmDialog';
import { EmptyState } from './EmptyState';
import { ExportButton } from './ExportButton';

export const TransactionsList = () => {
  const { role, getFilteredTransactions, deleteTransaction, addTransaction, isLoading } = useDashboard();
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, id: null });

  const transactions = getFilteredTransactions().sort((a, b) => new Date(b.date) - new Date(a.date));

  const handleAddTransaction = (formData) => {
    addTransaction(formData);
    setShowAddForm(false);
  };

  const handleDeleteClick = (id) => {
    setDeleteConfirm({ isOpen: true, id });
  };

  const handleConfirmDelete = () => {
    deleteTransaction(deleteConfirm.id);
    setDeleteConfirm({ isOpen: false, id: null });
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-900">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Transactions</h2>
        <div className="flex items-center gap-3">
          {transactions.length > 0 && <ExportButton data={transactions} filename="transactions" />}
          {role === 'admin' && (
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-indigo-700 disabled:bg-slate-400 text-white rounded-lg font-medium transition-colors disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin">⏳</div>
                  Processing...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Add
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Add Transaction Form */}
      {showAddForm && role === 'admin' && (
        <TransactionForm
          onSubmit={handleAddTransaction}
          onCancel={() => setShowAddForm(false)}
          isLoading={isLoading}
        />
      )}

      {/* Transactions List */}
      <div className="overflow-x-auto">
        {transactions.length === 0 ? (
          <EmptyState
            icon={() => <div className="text-4xl">📊</div>}
            title="No transactions found"
            description="Try adjusting your filters or add a new transaction to get started."
            action={role === 'admin' ? {
              label: 'Add Transaction',
              onClick: () => setShowAddForm(true)
            } : null}
          />
        ) : (
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Amount</th>
                {role === 'admin' && (
                  <th className="px-6 py-3 text-center text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Action</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {transactions.map(transaction => (
                <tr
                  key={transaction.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-slate-900 dark:text-white font-medium">{transaction.date}</td>
                  <td className="px-6 py-4 text-sm text-slate-900 dark:text-white">{transaction.description}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium">
                      {transaction.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      transaction.type === 'income'
                        ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                        : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'
                    }`}>
                      {transaction.type === 'income' ? '📈 Income' : '📉 Expense'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-right font-bold text-slate-900 dark:text-white">
                    {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  {role === 'admin' && (
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDeleteClick(transaction.id)}
                        disabled={isLoading}
                        className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900 disabled:opacity-50 disabled:cursor-not-allowed rounded transition-colors"
                        title="Delete transaction"
                      >
                        {isLoading ? (
                          <div className="animate-spin">⏳</div>
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Transaction?"
        message="This action cannot be undone. The transaction will be permanently removed."
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirm({ isOpen: false, id: null })}
        isDangerous={true}
      />
    </div>
  );
};
