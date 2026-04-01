import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../api/mockApi';

const DashboardContext = createContext();

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};

export const DashboardProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [role, setRole] = useState(() => {
    return localStorage.getItem('fin_role') || 'Viewer'; // 'Viewer' or 'Admin'
  });

  // Fetch initial data simulating network request
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const data = await api.fetchTransactions();
        setTransactions(data);
      } catch (e) {
        console.error("Failed to fetch transactions");
      } finally {
        setIsLoading(false);
      }
    };
    
    loadData();
  }, []);

  // Persist role changes synchronously
  useEffect(() => {
    localStorage.setItem('fin_role', role);
  }, [role]);

  // Actions wrapped in mock API calls
  const addTransaction = async (transaction) => {
    setIsLoading(true);
    try {
      const newTx = await api.addTransaction(transaction);
      setTransactions(prev => [newTx, ...prev]);
    } finally {
      setIsLoading(false);
    }
  };

  const editTransaction = async (id, updatedTx) => {
    setIsLoading(true);
    try {
      await api.updateTransaction(id, updatedTx);
      setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, ...updatedTx } : tx));
    } finally {
      setIsLoading(false);
    }
  };

  const deleteTransaction = async (id) => {
    setIsLoading(true);
    try {
      await api.deleteTransaction(id);
      setTransactions(prev => prev.filter(tx => tx.id !== id));
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    transactions,
    addTransaction,
    editTransaction,
    deleteTransaction,
    role,
    setRole,
    isLoading
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};
