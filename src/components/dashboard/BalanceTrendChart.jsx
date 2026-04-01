import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboard } from '../../context/DashboardContext';

const BalanceTrendChart = () => {
  const { transactions, theme } = useDashboard();

  // Simple transformation of transactions into a chronologically ordered trend
  const data = useMemo(() => {
    // Sort transactions by date ascending
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    let currentBalance = 0;
    const aggregatedData = {};

    sorted.forEach(tx => {
      const amount = parseFloat(tx.amount);
      if (tx.type === 'income') {
        currentBalance += amount;
      } else {
        currentBalance -= amount;
      }
      
      // Store the latest balance for that date
      aggregatedData[tx.date] = currentBalance;
    });

    return Object.keys(aggregatedData).map(date => ({
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      balance: aggregatedData[date]
    }));
  }, [transactions]);

  const textColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = theme === 'dark' ? '#334155' : '#e2e8f0';

  return (
    <div className="Card" style={containerStyle}>
      <h3 style={titleStyle}>Balance Trend</h3>
      <div style={chartWrapperStyle}>
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
              <XAxis dataKey="date" tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-bg-primary)', 
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-primary)',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-md)'
                }}
                itemStyle={{ color: 'var(--color-primary)', fontWeight: 600 }}
              />
              <Area 
                type="monotone" 
                dataKey="balance" 
                stroke="var(--color-primary)" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorBalance)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div style={emptyStateStyle}>No data available</div>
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
  minWidth: 0 // fixes flexbox chart shrinking/overflow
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

export default BalanceTrendChart;
