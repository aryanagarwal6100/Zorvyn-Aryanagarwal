import React, { useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { AlertCircle, TrendingUp, Trophy, ArrowDownRight } from 'lucide-react';

const InsightsView = () => {
  const { transactions } = useDashboard();

  const insights = useMemo(() => {
    if (transactions.length === 0) return null;

    // 1. Highest Spending Category
    const expenses = transactions.filter(tx => tx.type === 'expense');
    const categories = {};
    expenses.forEach(tx => {
      categories[tx.category] = (categories[tx.category] || 0) + parseFloat(tx.amount);
    });
    
    let highestCat = { name: 'None', amount: 0 };
    Object.keys(categories).forEach(cat => {
      if (categories[cat] > highestCat.amount) {
        highestCat = { name: cat, amount: categories[cat] };
      }
    });

    // 2. Average Transaction Size
    const avgExpense = expenses.length 
      ? expenses.reduce((a, b) => a + parseFloat(b.amount), 0) / expenses.length 
      : 0;

    // 3. Largest Single Transaction
    let largestTx = { amount: 0, description: 'None' };
    expenses.forEach(tx => {
      if (parseFloat(tx.amount) > largestTx.amount) {
        largestTx = { amount: parseFloat(tx.amount), description: tx.description };
      }
    });

    return { highestCat, avgExpense, largestTx };
  }, [transactions]);

  if (!insights) {
    return (
      <div style={emptyStateStyle}>
        No data available to generate insights. Add some transactions first!
      </div>
    );
  }

  const { highestCat, avgExpense, largestTx } = insights;

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Smart Observations</h2>
      
      <div style={gridStyle}>
        {/* Insight 1: Highest Category */}
        <div className="Card" style={cardStyle}>
          <div style={iconWrapperStyle}>
            <Trophy size={24} color="var(--color-warning)" />
          </div>
          <div style={contentStyle}>
            <h3 style={cardTitleStyle}>Highest Spending Category</h3>
            <p style={highlightText}>
              You've spent <strong>${highestCat.amount.toFixed(2)}</strong> on <span style={badgeStyle}>{highestCat.name}</span>.
            </p>
            <p style={subTextStyle}>Consider reviewing your budget for this category.</p>
          </div>
        </div>

        {/* Insight 2: Average Expense */}
        <div className="Card" style={cardStyle}>
          <div style={iconWrapperStyle}>
            <TrendingUp size={24} color="var(--color-primary)" />
          </div>
          <div style={contentStyle}>
            <h3 style={cardTitleStyle}>Average Expense Size</h3>
            <p style={highlightText}>
              Your average expense is <strong>${avgExpense.toFixed(2)}</strong> per transaction.
            </p>
            <p style={subTextStyle}>Look for repeating small purchases that add up quickly.</p>
          </div>
        </div>

        {/* Insight 3: Single Largest Expense */}
        <div className="Card" style={cardStyle}>
          <div style={iconWrapperStyle}>
            <ArrowDownRight size={24} color="var(--color-danger)" />
          </div>
          <div style={contentStyle}>
            <h3 style={cardTitleStyle}>Largest Splurge</h3>
            <p style={highlightText}>
              <strong>${largestTx.amount.toFixed(2)}</strong> for {largestTx.description}.
            </p>
            <p style={subTextStyle}>Was this a planned purchase or an impulse buy?</p>
          </div>
        </div>

        {/* Insight 4: General Suggestion */}
        <div className="Card" style={{...cardStyle, gridColumn: '1 / -1', backgroundColor: 'var(--color-bg-tertiary)'}}>
          <div style={{display: 'flex', alignItems: 'flex-start', gap: '1rem'}}>
             <AlertCircle size={28} color="var(--color-success)" style={{ flexShrink: 0 }} />
             <div>
               <h3 style={cardTitleStyle}>Healthy Financial Habit</h3>
               <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem', lineHeight: '1.6' }}>
                Consistency is key. Try the 50/30/20 rule: Allocate 50% of your income to needs, 30% to wants, and 20% to savings and debt repayment. Keep tracking your expenses to ensure you stay aligned with your long-term goals.
               </p>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

const emptyStateStyle = {
  padding: '4rem',
  textAlign: 'center',
  color: 'var(--color-text-tertiary)'
};

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem'
};

const titleStyle = {
  fontSize: '1.25rem',
  fontWeight: 600,
  color: 'var(--color-text-primary)'
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '1.5rem'
};

const cardStyle = {
  padding: '1.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem'
};

const iconWrapperStyle = {
  width: '48px',
  height: '48px',
  borderRadius: '50%',
  backgroundColor: 'var(--color-bg-tertiary)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const contentStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem'
};

const cardTitleStyle = {
  fontSize: '1rem',
  fontWeight: 600,
  color: 'var(--color-text-primary)'
};

const highlightText = {
  fontSize: '1rem',
  color: 'var(--color-text-secondary)',
  lineHeight: 1.5
};

const badgeStyle = {
  display: 'inline-block',
  padding: '0.15rem 0.5rem',
  borderRadius: 'var(--radius-sm)',
  backgroundColor: 'var(--color-bg-primary)',
  border: '1px solid var(--color-border)',
  color: 'var(--color-text-primary)',
  fontSize: '0.85rem',
  fontWeight: 500
};

const subTextStyle = {
  fontSize: '0.8rem',
  color: 'var(--color-text-tertiary)',
  marginTop: '0.25rem'
};

export default InsightsView;
