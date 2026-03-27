import React, { useState } from 'react';
import { addTransaction } from '../api';

function TransactionManager({ onRefresh }) {
  const [type, setType] = useState('income');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !description) return;
    
    setLoading(true);
    try {
      await addTransaction({ type, amount: Number(amount), description });
      setAmount('');
      setDescription('');
      onRefresh();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel">
      <h3>Add Transaction</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <button 
            type="button" 
            className={type === 'income' ? '' : 'secondary'}
            onClick={() => setType('income')}
            style={{ flex: 1, backgroundColor: type === 'income' ? 'var(--success)' : '' }}
          >Income</button>
          <button 
            type="button" 
            className={type === 'expense' ? '' : 'secondary'}
            onClick={() => setType('expense')}
            style={{ flex: 1, backgroundColor: type === 'expense' ? 'var(--danger)' : '' }}
          >Expense</button>
        </div>
        
        <input 
          type="number" 
          placeholder="Amount" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)}
          min="0.01" step="0.01" required 
        />
        <input 
          type="text" 
          placeholder="Description" 
          value={description} 
          onChange={(e) => setDescription(e.target.value)}
          required 
        />
        
        <button type="submit" disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Adding...' : 'Save Transaction'}
        </button>
      </form>
    </div>
  );
}

export default TransactionManager;
