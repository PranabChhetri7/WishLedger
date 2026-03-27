import React from 'react';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount || 0);
};

function DashboardOverview({ data, loading }) {
  if (loading) return <div className="glass-panel" style={{ marginBottom: '2rem' }}>Loading Overview...</div>;
  if (!data) return null;

  return (
    <div className="glass-panel" style={{ marginBottom: '2rem' }}>
      <h3>Available Balance</h3>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: data.balance >= 0 ? 'var(--success)' : 'var(--danger)' }}>
        {formatCurrency(data.balance)}
      </h2>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span style={{ color: 'var(--text-secondary)' }}><span className="status-indicator status-income"></span>Income</span>
        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{formatCurrency(data.totalIncome)}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ color: 'var(--text-secondary)' }}><span className="status-indicator status-expense"></span>Expenses</span>
        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{formatCurrency(data.totalExpense)}</span>
      </div>
    </div>
  );
}

export default DashboardOverview;
