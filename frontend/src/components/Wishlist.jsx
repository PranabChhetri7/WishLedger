import React, { useState } from 'react';
import { addWish, fulfillWish, deleteWish } from '../api';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount || 0);
};

function WishlistItem({ item, onFulfill, onDelete, affordable, isVault }) {
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleBuy = async () => {
    setLoading(true);
    await onFulfill(item._id);
    setLoading(false);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    await onDelete(item._id);
    setDeleteLoading(false);
  };

  const priorityLabel = item.priority === 3 ? 'High' : item.priority === 2 ? 'Med' : 'Low';
  
  return (
    <div className="glass-panel" style={{ padding: '1rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '4px' }}>
          {item.title}
          {item.link && (
            <a href={item.link.startsWith('http') ? item.link : `https://${item.link}`} target="_blank" rel="noopener noreferrer" style={{ marginLeft: '0.5rem', fontSize: '0.85rem', color: 'var(--cyan)', textDecoration: 'none' }}>
              [View Product]
            </a>
          )}
        </h4>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          {item.category.toUpperCase()} • Priority: {priorityLabel}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: 600, color: '#fff' }}>
          {formatCurrency(item.cost)}
        </div>
        {!isVault && affordable && (
          <button onClick={handleBuy} disabled={loading || deleteLoading} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
            {loading ? '...' : 'Buy'}
          </button>
        )}
        <button onClick={handleDelete} disabled={loading || deleteLoading} className="secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', backgroundColor: 'var(--danger)', opacity: 0.8 }}>
          {deleteLoading ? '...' : 'Delete'}
        </button>
      </div>
    </div>
  );
}

function WishForm({ onRefresh }) {
  const [title, setTitle] = useState('');
  const [cost, setCost] = useState('');
  const [link, setLink] = useState('');
  const [category, setCategory] = useState('product');
  const [priority, setPriority] = useState('2');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !cost) return;

    setLoading(true);
    try {
      await addWish({ title, cost: Number(cost), category, priority: Number(priority), link });
      setTitle('');
      setCost('');
      setLink('');
      onRefresh();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel" style={{ marginBottom: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>I want to buy...</label>
        <input style={{ marginBottom: 0 }} type="text" placeholder="MacBook Pro" value={title} onChange={e => setTitle(e.target.value)} required />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Cost</label>
        <input style={{ marginBottom: 0 }} type="number" placeholder="2000" value={cost} onChange={e => setCost(e.target.value)} min="1" required />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Link (optional)</label>
        <input style={{ marginBottom: 0 }} type="text" placeholder="https://..." value={link} onChange={e => setLink(e.target.value)} />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Category</label>
        <select style={{ marginBottom: 0 }} value={category} onChange={e => setCategory(e.target.value)}>
          <option value="product">Product</option>
          <option value="movie">Movie</option>
          <option value="travel">Travel</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Priority</label>
        <select style={{ marginBottom: 0 }} value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="3">High</option>
          <option value="2">Medium</option>
          <option value="1">Low</option>
        </select>
      </div>
      <button style={{ marginBottom: 0 }} type="submit" disabled={loading}>+</button>
    </form>
  );
}

function Wishlist({ data, loading, onRefresh }) {
  const handleFulfill = async (id) => {
    await fulfillWish(id);
    onRefresh();
  };

  const handleDelete = async (id) => {
    await deleteWish(id);
    onRefresh();
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
        Wishlist
      </h2>
      
      <WishForm onRefresh={onRefresh} />

      {loading ? (
        <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>Loading Wishes...</div>
      ) : (
        <>
          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
              <span className="status-indicator status-buy-first"></span>
              Smart Pick: Buy First
            </h3>
            {data?.buyFirst?.length > 0 ? (
              data.buyFirst.map(w => <WishlistItem key={w._id} item={w} onFulfill={handleFulfill} onDelete={handleDelete} affordable={true} />)
            ) : (
              <p>No high-priority affordable items right now.</p>
            )}
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
              <span className="status-indicator status-affordable"></span>
              Can Afford Right Now
            </h3>
            {data?.canAfford?.filter(w => !data.buyFirst.find(b => b._id === w._id)).length > 0 ? (
              data.canAfford
                .filter(w => !data.buyFirst.find(b => b._id === w._id))
                .map(w => <WishlistItem key={w._id} item={w} onFulfill={handleFulfill} onDelete={handleDelete} affordable={true} />)
            ) : (
              <p>No other affordable items.</p>
            )}
          </div>

          <div>
            <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
              <span className="status-indicator status-wait"></span>
              Wait For It...
            </h3>
            {data?.waitFor?.length > 0 ? (
              data.waitFor.map(w => <WishlistItem key={w._id} item={w} onFulfill={handleFulfill} onDelete={handleDelete} affordable={false} />)
            ) : (
              <p>No items to wait for.</p>
            )}
          </div>

          <div style={{ marginTop: '4rem', opacity: 0.8 }}>
            <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
              <span className="status-indicator status-income"></span>
              Items Vault (Already Bought)
            </h3>
            {data?.vault?.length > 0 ? (
              data.vault.map(w => <WishlistItem key={w._id} item={w} onDelete={handleDelete} isVault={true} />)
            ) : (
              <p>No items bought yet.</p>
            )}
          </div>
        </>
      )}
      
      {/* For layout responsiveness if screen is small */}
      <style>{`
        @media (max-width: 900px) {
          form.glass-panel {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 600px) {
          form.glass-panel {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default Wishlist;
