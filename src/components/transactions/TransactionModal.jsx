import React, { useState, useEffect } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { X } from 'lucide-react';

const TransactionModal = ({ onClose, existingTx }) => {
  const { addTransaction, editTransaction } = useDashboard();
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    amount: '',
    category: '',
    type: 'expense',
    description: ''
  });

  useEffect(() => {
    if (existingTx) {
      setFormData({
        ...existingTx,
        amount: existingTx.amount.toString() // Needs to be string for input
      });
    }
  }, [existingTx]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.date || !formData.category || !formData.description) {
      alert("Please fill in all fields.");
      return;
    }

    const payload = { ...formData, amount: parseFloat(formData.amount) };

    if (existingTx) {
      editTransaction(existingTx.id, payload);
    } else {
      addTransaction(payload);
    }
    onClose();
  };

  return (
    <div style={overlayStyle}>
      <div className="Card" style={modalContentStyle}>
        <div style={headerStyle}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
            {existingTx ? 'Edit Transaction' : 'New Transaction'}
          </h2>
          <button onClick={onClose} style={closeBtnStyle}>
            <X size={20} color="var(--color-text-secondary)" />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={formStyle}>
          <div className="InputGroup">
            <label className="Label">Type</label>
            <select name="type" className="Input" value={formData.type} onChange={handleChange}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div style={grid2Cols}>
            <div className="InputGroup">
              <label className="Label">Amount</label>
              <input 
                type="number" 
                step="0.01"
                min="0"
                name="amount" 
                className="Input" 
                value={formData.amount} 
                onChange={handleChange}
                placeholder="0.00"
              />
            </div>
            <div className="InputGroup">
              <label className="Label">Date</label>
              <input 
                type="date" 
                name="date" 
                className="Input" 
                value={formData.date} 
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="InputGroup">
            <label className="Label">Category</label>
            <input 
              type="text" 
              name="category" 
              className="Input" 
              value={formData.category} 
              onChange={handleChange}
              placeholder="e.g., Groceries, Rent, Salary..."
            />
          </div>

          <div className="InputGroup">
            <label className="Label">Description</label>
            <input 
              type="text" 
              name="description" 
              className="Input" 
              value={formData.description} 
              onChange={handleChange}
              placeholder="Brief details..."
            />
          </div>

          <div style={footerStyle}>
            <button type="button" className="Btn BtnSecondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="Btn BtnPrimary">
              {existingTx ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const overlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  backdropFilter: 'blur(4px)',
  zIndex: 100,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: 'var(--space-4)'
};

const modalContentStyle = {
  width: '100%',
  maxWidth: '450px',
  display: 'flex',
  flexDirection: 'column',
  animation: 'slideUp 0.3s ease-out'
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1.5rem',
  borderBottom: '1px solid var(--color-border)'
};

const closeBtnStyle = {
  padding: '0.25rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'var(--radius-sm)'
};

const formStyle = {
  padding: '1.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem'
};

const grid2Cols = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '1rem'
};

const footerStyle = {
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '1rem',
  marginTop: '0.5rem',
  paddingTop: '1.5rem',
  borderTop: '1px solid var(--color-border)'
};

// We can add the animation to index.css
const animationCSS = `
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
`;

// Inject keyframes globally dynamically (optional but neat)
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = animationCSS;
  document.head.appendChild(style);
}

export default TransactionModal;
