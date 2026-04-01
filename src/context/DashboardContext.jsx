import React, { createContext, useContext, useState, useEffect } from 'react';

// Helper to generate some initial mock data
const generateMockTransactions = () => {
  const categories = ['Housing', 'Food', 'Transportation', 'Entertainment', 'Utilities', 'Salary', 'Investment'];
  
  return [
    { id: '1', date: '2023-10-01', amount: 4500, category: 'Salary', type: 'income', description: 'Monthly Salary' },
    { id: '2', date: '2023-10-02', amount: 1500, category: 'Housing', type: 'expense', description: 'Rent' },
    { id: '3', date: '2023-10-05', amount: 80, category: 'Utilities', type: 'expense', description: 'Internet Bill' },
    { id: '4', date: '2023-10-08', amount: 120, category: 'Food', type: 'expense', description: 'Groceries' },
    { id: '5', date: '2023-10-10', amount: 50, category: 'Transportation', type: 'expense', description: 'Gas' },
    { id: '6', date: '2023-10-12', amount: 200, category: 'Entertainment', type: 'expense', description: 'Concert Ticket' },
    { id: '7', date: '2023-10-15', amount: 150, category: 'Food', type: 'expense', description: 'Restaurant' },
    { id: '8', date: '2023-10-18', amount: 300, category: 'Investment', type: 'expense', description: 'Stock Purchase' },
    { id: '9', date: '2023-10-20', amount: 60, category: 'Utilities', type: 'expense', description: 'Water Bill' },
    { id: '10', date: '2023-10-25', amount: 40, category: 'Transportation', type: 'expense', description: 'Train Ticket' },
  ];
};

const DashboardContext = createContext();

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};

export const DashboardProvider = ({ children }) => {
  // Try to load state from localStorage, else use default
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('fin_transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return generateMockTransactions();
      }
    }
    return generateMockTransactions();
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem('fin_role') || 'Viewer'; // 'Viewer' or 'Admin'
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('fin_theme') || 'light';
  });

  // Persist state changes
  useEffect(() => {
    localStorage.setItem('fin_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('fin_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('fin_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Actions
  const addTransaction = (transaction) => {
    const newTx = { ...transaction, id: Date.now().toString() };
    setTransactions(prev => [newTx, ...prev]);
  };

  const editTransaction = (id, updatedTx) => {
    setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, ...updatedTx } : tx));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
  };

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  
  const value = {
    transactions,
    addTransaction,
    editTransaction,
    deleteTransaction,
    role,
    setRole,
    theme,
    toggleTheme
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};
