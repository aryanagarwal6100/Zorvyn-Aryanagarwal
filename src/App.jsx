import React, { useState } from 'react';
import { DashboardProvider } from './context/DashboardContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';

// Placeholders for now
const Dashboard = React.lazy(() => import('./components/dashboard/DashboardView'));
const Transactions = React.lazy(() => import('./components/transactions/TransactionsView'));
const Insights = React.lazy(() => import('./components/insights/InsightsView'));

function AppContent() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      case 'insights':
        return <Insights />;
      default:
        return <Dashboard />;
    }
  };

  const getPageTitle = () => {
    switch (currentView) {
      case 'dashboard': return 'Dashboard Overview';
      case 'transactions': return 'Transactions';
      case 'insights': return 'Insights & Analytics';
      default: return 'Overview';
    }
  };

  return (
    <div className="AppLayout">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="MainContent">
        <Header title={getPageTitle()} />
        <div className="Container">
          <React.Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Loading view...</div>}>
            {renderView()}
          </React.Suspense>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <DashboardProvider>
      <AppContent />
    </DashboardProvider>
  );
}

export default App;
