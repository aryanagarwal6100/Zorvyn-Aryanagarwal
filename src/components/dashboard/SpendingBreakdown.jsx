import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useDashboard } from '../../context/DashboardContext';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#64748b'];

const SpendingBreakdown = () => {
  const { transactions, theme } = useDashboard();

  const data = useMemo(() => {
    const expenses = transactions.filter(tx => tx.type === 'expense');
    const categories = {};

    expenses.forEach(tx => {
      categories[tx.category] = (categories[tx.category] || 0) + parseFloat(tx.amount);
    });

    return Object.keys(categories)
      .map(key => ({ name: key, value: categories[key] }))
      .sort((a, b) => b.value - a.value); // Sort biggest first
  }, [transactions]);

  const textColor = theme === 'dark' ? '#cbd5e1' : '#475569';

  const renderCustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          backgroundColor: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)',
          padding: '0.5rem 1rem',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-md)',
          color: 'var(--color-text-primary)'
        }}>
          <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{payload[0].name}</p>
          <p style={{ color: payload[0].payload.fill, fontSize: '0.875rem' }}>
            ${payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="Card" style={containerStyle}>
      <h3 style={titleStyle}>Spending Breakdown</h3>
      <div style={chartWrapperStyle}>
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={renderCustomTooltip} />
              <Legend 
                layout="horizontal" 
                verticalAlign="bottom" 
                align="center"
                wrapperStyle={{ fontSize: '12px', color: textColor, paddingTop: '20px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div style={emptyStateStyle}>No expenses found</div>
        )}
      </div>
    </div>
  );
};

const containerStyle = {
  padding: '1.5rem',
  display: 'flex',
  flexDirection: 'column',
  height: '400px',
  minWidth: 0
};

const titleStyle = {
  fontSize: '1.125rem',
  fontWeight: 600,
  color: 'var(--color-text-primary)',
  marginBottom: '1.5rem'
};

const chartWrapperStyle = {
  flex: 1,
  minHeight: 0,
  minWidth: 0
};

const emptyStateStyle = {
  height: '100%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  color: 'var(--color-text-tertiary)',
  fontSize: '0.875rem'
};

export default SpendingBreakdown;
