// Simulated backend layer
const DELAY_MS = 500; // Simulated network delay

const generateMockTransactions = () => {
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

const getPersistedData = () => {
  const saved = localStorage.getItem('fin_transactions');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return generateMockTransactions();
    }
  }
  return generateMockTransactions();
};

const savePersistedData = (data) => {
  localStorage.setItem('fin_transactions', JSON.stringify(data));
};

export const api = {
  fetchTransactions: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(getPersistedData()), DELAY_MS);
    });
  },

  addTransaction: async (transaction) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentData = getPersistedData();
        const newTx = { ...transaction, id: Date.now().toString() };
        const updatedData = [newTx, ...currentData];
        savePersistedData(updatedData);
        resolve(newTx);
      }, DELAY_MS);
    });
  },

  updateTransaction: async (id, updatedTx) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentData = getPersistedData();
        const updatedData = currentData.map(tx => tx.id === id ? { ...tx, ...updatedTx } : tx);
        savePersistedData(updatedData);
        resolve(updatedTx);
      }, DELAY_MS);
    });
  },

  deleteTransaction: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentData = getPersistedData();
        const updatedData = currentData.filter(tx => tx.id !== id);
        savePersistedData(updatedData);
        resolve(id);
      }, DELAY_MS);
    });
  }
};
