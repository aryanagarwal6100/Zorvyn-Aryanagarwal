import React, { useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

const SummaryCards = () => {
  const { transactions } = useDashboard();

  const { totalBalance, totalIncome, totalExpense } = useMemo(() => {
    let income = 0;
    let expense = 0;

    transactions.forEach(tx => {
      if (tx.type === 'income') {
        income += parseFloat(tx.amount);
      } else {
        expense += parseFloat(tx.amount);
      }
    });

    return {
      totalIncome: income,
      totalExpense: expense,
      totalBalance: income - expense
    };
  }, [transactions]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
  };

  const cards = [
    {
      title: 'Total Balance',
      amount: totalBalance,
      icon: Wallet,
      color: 'var(--color-primary)',
      bgColor: 'rgba(59, 130, 246, 0.1)'
    },
    {
      title: 'Total Income',
      amount: totalIncome,
      icon: TrendingUp,
      color: 'var(--color-success)',
      bgColor: 'rgba(16, 185, 129, 0.1)'
    },
    {
      title: 'Total Expenses',
      amount: totalExpense,
      icon: TrendingDown,
      color: 'var(--color-danger)',
      bgColor: 'rgba(239, 68, 68, 0.1)'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div style={gridStyle} variants={containerVariants} initial="hidden" animate="show">
      {cards.map((card, index) => (
        <motion.div key={index} variants={itemVariants} className="Card" style={cardStyle}>
          <div style={contentStyle}>
            <div style={{...iconWrapperStyle, backgroundColor: card.bgColor, color: card.color}}>
              <card.icon size={24} />
            </div>
            <div style={textStyle}>
              <h3 style={titleStyle}>{card.title}</h3>
              <p style={amountStyle}>{formatCurrency(card.amount)}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: 'var(--space-6)',
  width: '100%'
};

const cardStyle = {
  padding: '1.5rem',
};

const contentStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1.25rem'
};

const iconWrapperStyle = {
  width: '48px',
  height: '48px',
  borderRadius: '12px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
};

const textStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem'
};

const titleStyle = {
  fontSize: '0.875rem',
  fontWeight: 500,
  color: 'var(--color-text-secondary)'
};

const amountStyle = {
  fontSize: '1.5rem',
  fontWeight: 700,
  color: 'var(--color-text-primary)'
};

export default SummaryCards;
