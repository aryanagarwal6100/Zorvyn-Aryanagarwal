import React, { useState, useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Search, Filter, Plus, Edit2, Trash2 } from 'lucide-react';
import TransactionModal from './TransactionModal';

const TransactionsView = () => {
  const { transactions, role, deleteTransaction } = useDashboard();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterType, setFilterType] = useState('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  // Extract unique categories for filter
  const categories = useMemo(() => {
    const cats = new Set(transactions.map(tx => tx.category));
    return ['All', ...Array.from(cats)].sort();
  }, [transactions]);

  // Derived filtered data
  const filteredData = useMemo(() => {
    return transactions.filter(tx => {
      const matchSearch = tx.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          tx.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = filterCategory === 'All' || tx.category === filterCategory;
      const matchType = filterType === 'All' || tx.type === filterType;
      
      return matchSearch && matchCategory && matchType;
    });
  }, [transactions, searchTerm, filterCategory, filterType]);

  const handleEdit = (tx) => {
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingTx(null);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  return (
    <div style={containerStyle}>
      {/* Controls Bar */}
      <div style={controlsStyle}>
        <div style={filterGroupStyle}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={searchIconStyle} />
            <input 
              type="text" 
              placeholder="Search transactions..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="Input"
              style={{ paddingLeft: '2.5rem', width: '250px' }}
            />
          </div>
          
          <select 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
            className="Input"
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
            className="Input"
          >
            <option value="All">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        {role === 'Admin' && (
          <button className="Btn BtnPrimary" onClick={handleAddNew}>
            <Plus size={18} /> New Transaction
          </button>
        )}
      </div>

      {/* Transactions Table */}
      <div className="Card" style={tableContainerStyle}>
        <table style={tableStyle}>
          <thead>
            <tr style={thRowStyle}>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Category</th>
              <th style={{...thStyle, textAlign: 'right'}}>Amount</th>
              {role === 'Admin' && <th style={{...thStyle, textAlign: 'right'}}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map(tx => (
                <tr key={tx.id} style={trStyle} className="TableRow">
                  <td style={tdStyle}>{tx.date}</td>
                  <td style={{...tdStyle, fontWeight: 500}}>{tx.description}</td>
                  <td style={tdStyle}>
                    <span style={badgeStyle}>{tx.category}</span>
                  </td>
                  <td style={{
                    ...tdStyle, 
                    textAlign: 'right', 
                    fontWeight: 600,
                    color: tx.type === 'income' ? 'var(--color-success)' : 'var(--color-text-primary)'
                  }}>
                    {tx.type === 'income' ? '+' : '-'}${parseFloat(tx.amount).toFixed(2)}
                  </td>
                  {role === 'Admin' && (
                    <td style={{...tdStyle, textAlign: 'right'}}>
                      <div style={actionsContainerStyle}>
                        <button onClick={() => handleEdit(tx)} style={actionBtnStyle}>
                          <Edit2 size={16} color="var(--color-primary)" />
                        </button>
                        <button onClick={() => handleDelete(tx.id)} style={actionBtnStyle}>
                          <Trash2 size={16} color="var(--color-danger)" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={role === 'Admin' ? 5 : 4} style={emptyTdStyle}>
                  No transactions found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <TransactionModal 
          onClose={() => setIsModalOpen(false)} 
          existingTx={editingTx} 
        />
      )}
    </div>
  );
};

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-6)'
};

const controlsStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '1rem'
};

const filterGroupStyle = {
  display: 'flex',
  gap: '1rem',
  alignItems: 'center',
  flexWrap: 'wrap'
};

const searchIconStyle = {
  position: 'absolute',
  left: '0.75rem',
  top: '50%',
  transform: 'translateY(-50%)',
  color: 'var(--color-text-tertiary)'
};

const tableContainerStyle = {
  overflowX: 'auto',
  borderRadius: 'var(--radius-lg)'
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  textAlign: 'left'
};

const thRowStyle = {
  borderBottom: '1px solid var(--color-border)',
  backgroundColor: 'var(--color-bg-primary)'
};

const thStyle = {
  padding: '1rem 1.5rem',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  color: 'var(--color-text-secondary)',
  fontWeight: 600,
  letterSpacing: '0.05em'
};

const trStyle = {
  borderBottom: '1px solid var(--color-border)',
  transition: 'background-color 0.2s'
};

const tdStyle = {
  padding: '1rem 1.5rem',
  fontSize: '0.875rem',
  color: 'var(--color-text-secondary)',
  verticalAlign: 'middle'
};

const badgeStyle = {
  display: 'inline-block',
  padding: '0.25rem 0.5rem',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--color-bg-tertiary)',
  color: 'var(--color-text-primary)',
  fontSize: '0.75rem',
  fontWeight: 500
};

const actionsContainerStyle = {
  display: 'flex',
  gap: '0.5rem',
  justifyContent: 'flex-end'
};

const actionBtnStyle = {
  padding: '0.25rem',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'transparent'
};

const emptyTdStyle = {
  padding: '3rem 1.5rem',
  textAlign: 'center',
  color: 'var(--color-text-tertiary)',
  fontSize: '0.875rem'
};

export default TransactionsView;
