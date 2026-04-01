import React from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { LayoutDashboard, ReceiptText, BarChart3, Sun, Moon, LogIn, Users } from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView }) => {
  const { role, setRole, theme, toggleTheme } = useDashboard();

  const handleRoleSwitch = () => {
    setRole(role === 'Admin' ? 'Viewer' : 'Admin');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ReceiptText },
    { id: 'insights', label: 'Insights', icon: BarChart3 }
  ];

  return (
    <aside style={sidebarStyle} className="Sidebar">
      <div style={logoContainer}>
        <div style={logoIcon}>Z</div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Zorvyn Fin</h2>
      </div>

      <nav style={navStyle}>
        {navItems.map((item) => (
          <button 
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            style={{
              ...navItemStyle,
              backgroundColor: currentView === item.id ? 'var(--color-bg-tertiary)' : 'transparent',
              color: currentView === item.id ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              borderLeft: currentView === item.id ? '3px solid var(--color-primary)' : '3px solid transparent'
            }}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div style={footerStyle}>
        <div style={flexCenterBetween} className="mb-4">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
            <Users size={16} />
            <span>{role} Role</span>
          </div>
          <button 
            onClick={handleRoleSwitch} 
            title="Switch Role"
            style={{ cursor: 'pointer', color: 'var(--color-primary)', background: 'none', border: 'none' }}
          >
            <LogIn size={16} />
          </button>
        </div>

        <button 
          className="Btn BtnSecondary" 
          onClick={toggleTheme} 
          style={{ width: '100%', justifyContent: 'center' }}
        >
          {theme === 'light' ? (
            <><Moon size={16} /> Dark Mode</>
          ) : (
            <><Sun size={16} /> Light Mode</>
          )}
        </button>
      </div>
    </aside>
  );
};

// Inline styles for simplicity & isolation from global CSS (except variables)
const sidebarStyle = {
  width: '260px',
  backgroundColor: 'var(--color-bg-secondary)',
  borderRight: '1px solid var(--color-border)',
  display: 'flex',
  flexDirection: 'column',
  height: '100vh',
  position: 'sticky',
  top: 0,
};

const logoContainer = {
  padding: '1.5rem',
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  borderBottom: '1px solid var(--color-border)'
};

const logoIcon = {
  width: '32px',
  height: '32px',
  backgroundColor: 'var(--color-primary)',
  color: 'white',
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '1.25rem'
};

const navStyle = {
  flex: 1,
  padding: '1.5rem 0',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem'
};

const navItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  padding: '0.75rem 1.5rem',
  width: '100%',
  textAlign: 'left',
  fontSize: '0.9rem',
  fontWeight: 500,
  transition: 'all var(--transition-normal)'
};

const footerStyle = {
  padding: '1.5rem',
  borderTop: '1px solid var(--color-border)'
};

const flexCenterBetween = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '1rem'
};

export default Sidebar;
