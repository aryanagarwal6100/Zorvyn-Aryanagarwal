import React, { useState, useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Search, Plus, Edit2, Trash2, Download, TableProperties, Calendar as CalendarIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TransactionModal from './TransactionModal';

const TransactionsView = () => {
  const { transactions, role, deleteTransaction } = useDashboard();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterType, setFilterType] = useState('All');
  
  // Advanced filtering
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  // Grouping
  const [groupBy, setGroupBy] = useState('None'); // None, Category, Month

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
      
      const txDate = new Date(tx.date);
      const matchStart = startDate ? txDate >= new Date(startDate) : true;
      const matchEnd = endDate ? txDate <= new Date(endDate) : true;

      return matchSearch && matchCategory && matchType && matchStart && matchEnd;
    });
  }, [transactions, searchTerm, filterCategory, filterType, startDate, endDate]);

  // Grouped data extraction
  const groupedData = useMemo(() => {
    if (groupBy === 'None') return { 'All Transactions': filteredData };

    const groups = {};
    filteredData.forEach(tx => {
      let key = 'Other';
      if (groupBy === 'Category') {
        key = tx.category;
      } else if (groupBy === 'Month') {
        const d = new Date(tx.date);
        key = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      }
      
      if (!groups[key]) groups[key] = [];
      groups[key].push(tx);
    });
    return groups;
  }, [filteredData, groupBy]);

  // Export functions
  const downloadCSV = () => {
    if (filteredData.length === 0) return;
    const headers = ['ID', 'Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = filteredData.map(tx => [
      tx.id, tx.date, `"${tx.description}"`, tx.category, tx.type, tx.amount
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'transactions.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadJSON = () => {
    if (filteredData.length === 0) return;
    const blob = new Blob([JSON.stringify(filteredData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'transactions.json');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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
              style={{ paddingLeft: '2.5rem', width: '220px' }}
            />
          </div>
          
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="Input">
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="Input">
            <option value="All">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--color-bg-secondary)', padding: '0.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
             <CalendarIcon size={16} color="var(--color-text-tertiary)" style={{ marginLeft: '0.5rem' }} />
             <input type="date" className="Input" style={{ border: 'none', padding: '0.25rem' }} value={startDate} onChange={e => setStartDate(e.target.value)} title="Start Date" />
             <span style={{ color: 'var(--color-text-tertiary)' }}>-</span>
             <input type="date" className="Input" style={{ border: 'none', padding: '0.25rem' }} value={endDate} onChange={e => setEndDate(e.target.value)} title="End Date" />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             <TableProperties size={16} color="var(--color-text-tertiary)" />
             <select value={groupBy} onChange={(e) => setGroupBy(e.target.value)} className="Input" style={{ padding: '0.4rem 0.75rem' }}>
                <option value="None">Group By: None</option>
                <option value="Category">Group By: Category</option>
                <option value="Month">Group By: Month</option>
             </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="Btn BtnSecondary" onClick={downloadCSV} title="Export CSV" disabled={filteredData.length === 0}>
             <Download size={16} /> CSV
          </button>
          <button className="Btn BtnSecondary" onClick={downloadJSON} title="Export JSON" disabled={filteredData.length === 0}>
             <Download size={16} /> JSON
          </button>
          {role === 'Admin' && (
            <button className="Btn BtnPrimary" onClick={handleAddNew}>
              <Plus size={18} /> New
            </button>
          )}
        </div>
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
            {Object.keys(groupedData).length > 0 ? (
              Object.keys(groupedData).map(groupName => (
                <React.Fragment key={groupName}>
                  {groupBy !== 'None' && (
                    <tr style={{ backgroundColor: 'var(--color-bg-tertiary)' }}>
                      <td colSpan={role === 'Admin' ? 5 : 4} style={{ padding: '0.75rem 1.5rem', fontWeight: 600, color: 'var(--color-primary)', fontSize: '0.875rem' }}>
                        {groupName} ({groupedData[groupName].length})
                      </td>
                    </tr>
                  )}
                  <AnimatePresence>
                    {groupedData[groupName].map(tx => (
                      <motion.tr 
                        key={tx.id} 
                        style={trStyle} 
                        className="TableRow"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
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
                                <Edit2 size={16} color="var(--color-text-secondary)" />
                              </button>
                              <button onClick={() => handleDelete(tx.id)} style={actionBtnStyle}>
                                <Trash2 size={16} color="var(--color-danger)" />
                              </button>
                            </div>
                          </td>
                        )}
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </React.Fragment>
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

// Styles
const containerStyle = { display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' };
const controlsStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' };
const filterGroupStyle = { display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' };
const searchIconStyle = { position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-tertiary)' };
const tableContainerStyle = { overflowX: 'auto', borderRadius: 'var(--radius-lg)' };
const tableStyle = { width: '100%', borderCollapse: 'collapse', textAlign: 'left' };
const thRowStyle = { borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-primary)' };
const thStyle = { padding: '1rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: 600, letterSpacing: '0.05em' };
const trStyle = { borderBottom: '1px solid var(--color-border)', transition: 'background-color 0.2s' };
const tdStyle = { padding: '1rem 1.5rem', fontSize: '0.875rem', color: 'var(--color-text-secondary)', verticalAlign: 'middle' };
const badgeStyle = { display: 'inline-block', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--color-bg-tertiary)', color: 'var(--color-text-primary)', fontSize: '0.75rem', fontWeight: 500 };
const actionsContainerStyle = { display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' };
const actionBtnStyle = { padding: '0.25rem', borderRadius: 'var(--radius-md)', backgroundColor: 'transparent' };
const emptyTdStyle = { padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--color-text-tertiary)', fontSize: '0.875rem' };

export default TransactionsView;
