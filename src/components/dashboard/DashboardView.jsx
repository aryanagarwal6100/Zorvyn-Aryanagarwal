import React from 'react';
import SummaryCards from './SummaryCards';
import BalanceTrendChart from './BalanceTrendChart';
import SpendingBreakdown from './SpendingBreakdown';

const DashboardView = () => {
  return (
    <div style={dashboardGrid}>
      <div style={fullWidth}>
        <SummaryCards />
      </div>
      
      <div style={chartsGrid}>
        <BalanceTrendChart />
        <SpendingBreakdown />
      </div>
    </div>
  );
};

const dashboardGrid = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-6)'
};

const fullWidth = {
  width: '100%'
};

const chartsGrid = {
  display: 'grid',
  gridTemplateColumns: '2fr 1fr',
  gap: 'var(--space-6)',
  width: '100%'
};

// Add a quick media query logic for the grid via regular CSS if needed, 
// though inline styles don't support media queries. We'll rely on the flex/grid behavior.
// For robust responsiveness, we can use window width or just ensure min-widths in the chart components.

export default DashboardView;
