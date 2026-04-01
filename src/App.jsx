import React, { useState } from 'react';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';

// Placeholders for now
const Dashboard = React.lazy(() => import('./components/dashboard/DashboardView'));
const Transactions = React.lazy(() => import('./components/transactions/TransactionsView'));
const Insights = React.lazy(() => import('./components/insights/InsightsView'));

function AppContent() {
  const [currentView, setCurrentView] = useState('dashboard');
  const { isLoading } = useDashboard();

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
      <main className="MainContent" style={{ position: 'relative' }}>
        <Header title={getPageTitle()} />
        <div className="Container">
          <React.Suspense fallback={<div style={loadingContainer}><Loader2 className="spinner" size={32} /></div>}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentView}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </React.Suspense>
        </div>

        {/* Global Loading Overlay for Mutations */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={overlayStyle}
            >
              <div style={spinnerBox}>
                <Loader2 size={36} color="var(--color-primary)" className="spin-anim" />
                <span style={{ marginTop: '0.75rem', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                  Syncing...
                </span>
                <style>
                  {`
                    @keyframes spin { 100% { transform: rotate(360deg); } }
                    .spin-anim { animation: spin 1s linear infinite; }
                  `}
                </style>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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

const loadingContainer = {
  display: 'flex',
  justifyContent: 'center',
  padding: '4rem',
  color: 'var(--color-primary)'
};

const overlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.4)',
  backdropFilter: 'blur(3px)',
  zIndex: 9999,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const spinnerBox = {
  backgroundColor: 'var(--color-bg-secondary)',
  padding: '1.5rem 2.5rem',
  borderRadius: 'var(--radius-lg)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  boxShadow: 'var(--shadow-lg)'
};

export default App;
