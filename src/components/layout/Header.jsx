import React from 'react';
import { Bell, Search, UserCircle } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

const Header = ({ title }) => {
  const { role } = useDashboard();

  return (
    <header style={headerStyle}>
      <div>
        <h1 style={titleStyle}>{title}</h1>
      </div>
      
      <div style={actionsStyle}>
        <div style={searchContainerStyle}>
          <Search size={18} style={searchIconStyle} />
          <input type="text" placeholder="Search..." style={searchInputStyle} />
        </div>
        
        <button style={iconButtonStyle} className="Btn">
          <Bell size={20} />
          <span style={badgeStyle}></span>
        </button>
        
        <div style={profileStyle}>
          <UserCircle size={32} color="var(--color-primary)" />
          <div style={userInfoStyle}>
            <span style={userNameStyle}>John Doe</span>
            <span style={userRoleStyle}>{role}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

const headerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '1.5rem var(--space-6)',
  backgroundColor: 'var(--color-bg-primary)',
  borderBottom: '1px solid var(--color-border)',
  position: 'sticky',
  top: 0,
  zIndex: 10
};

const titleStyle = {
  fontSize: '1.5rem',
  fontWeight: 600,
  color: 'var(--color-text-primary)'
};

const actionsStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem'
};

const searchContainerStyle = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center'
};

const searchIconStyle = {
  position: 'absolute',
  left: '0.75rem',
  color: 'var(--color-text-tertiary)'
};

const searchInputStyle = {
  padding: '0.5rem 1rem 0.5rem 2.5rem',
  borderRadius: 'var(--radius-full)',
  border: '1px solid var(--color-border)',
  backgroundColor: 'var(--color-bg-secondary)',
  color: 'var(--color-text-primary)',
  fontSize: '0.875rem',
  outline: 'none',
  width: '240px'
};

const iconButtonStyle = {
  position: 'relative',
  color: 'var(--color-text-secondary)',
  padding: '0.5rem'
};

const badgeStyle = {
  position: 'absolute',
  top: '4px',
  right: '4px',
  width: '8px',
  height: '8px',
  backgroundColor: 'var(--color-danger)',
  borderRadius: '50%',
  border: '2px solid var(--color-bg-primary)'
};

const profileStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  cursor: 'pointer',
  paddingLeft: '1rem',
  borderLeft: '1px solid var(--color-border)'
};

const userInfoStyle = {
  display: 'flex',
  flexDirection: 'column'
};

const userNameStyle = {
  fontSize: '0.875rem',
  fontWeight: 600,
  color: 'var(--color-text-primary)'
};

const userRoleStyle = {
  fontSize: '0.75rem',
  color: 'var(--color-text-secondary)',
  textTransform: 'uppercase'
};

export default Header;
