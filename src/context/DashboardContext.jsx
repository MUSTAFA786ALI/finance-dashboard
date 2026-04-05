import React, { createContext, useState, useEffect } from 'react';
import { mockTransactions } from '../data/mockData';

export const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [role, setRole] = useState('viewer');
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : mockTransactions;
  });
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [filters, setFilters] = useState({
    category: 'all',
    type: 'all',
    searchTerm: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  // Persist transactions to localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Persist dark mode to localStorage
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const addTransaction = async (transaction) => {
    setIsLoading(true);
    // Simulate API call with delay
    await new Promise(resolve => setTimeout(resolve, 800));
    const newTransaction = {
      ...transaction,
      id: Math.max(...transactions.map(t => t.id), 0) + 1,
    };
    setTransactions([...transactions, newTransaction]);
    setIsLoading(false);
  };

  const deleteTransaction = async (id) => {
    setIsLoading(true);
    // Simulate API call with delay
    await new Promise(resolve => setTimeout(resolve, 800));
    setTransactions(transactions.filter(t => t.id !== id));
    setIsLoading(false);
  };

  const editTransaction = (id, updatedData) => {
    setTransactions(
      transactions.map(t => (t.id === id ? { ...t, ...updatedData } : t))
    );
  };

  const getFilteredTransactions = () => {
    return transactions.filter(t => {
      const categoryMatch = filters.category === 'all' || t.category === filters.category;
      const typeMatch = filters.type === 'all' || t.type === filters.type;
      const searchMatch = t.description.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                         t.category.toLowerCase().includes(filters.searchTerm.toLowerCase());
      return categoryMatch && typeMatch && searchMatch;
    });
  };

  const value = {
    role,
    setRole,
    transactions,
    setTransactions,
    addTransaction,
    deleteTransaction,
    editTransaction,
    getFilteredTransactions,
    darkMode,
    setDarkMode,
    filters,
    setFilters,
    isLoading,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = React.useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
};
