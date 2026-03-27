import React, { useState, useEffect } from 'react';
import DashboardOverview from './components/DashboardOverview';
import TransactionManager from './components/TransactionManager';
import Wishlist from './components/Wishlist';
import { fetchDashboard } from './api';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const dashboardData = await fetchDashboard();
      setData(dashboardData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="app-container">
      <div className="sidebar animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <h1 style={{ marginBottom: '2rem' }}>WishLedger</h1>
        <DashboardOverview data={data} loading={loading} />
        <TransactionManager onRefresh={loadData} />
      </div>
      
      <div className="main-content animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <Wishlist data={data} loading={loading} onRefresh={loadData} />
      </div>
    </div>
  );
}

export default App;
