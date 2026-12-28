import { useEffect, useState } from 'react';
import API from '../api';
import Navbar from '../components/Navbar';

export default function Admin() {
  const [stats, setStats] = useState({ transactions: 0, habits: 0, goals: 0 });
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    Promise.all([API.get('/transactions'), API.get('/habits'), API.get('/goals')])
      .then(([t, h, g]) => {
        setStats({
          transactions: t.data.length,
          habits: h.data.length,
          goals: g.data.length,
        });
      })
      .catch(console.error);
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: '900px', margin: '30px auto', padding: '0 16px' }}>
        <h2>Admin Panel</h2>
        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
          <p style={{ margin: '0 0 6px' }}><strong>Logged-in Account:</strong> {user.name || 'User'} ({user.email || '-'})</p>
          <p style={{ margin: 0 }}><strong>Role:</strong> {user.role || 'user'}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <div style={{ color: '#64748b', fontSize: '14px' }}>Total Transactions</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{stats.transactions}</div>
          </div>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <div style={{ color: '#64748b', fontSize: '14px' }}>Active Habits</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{stats.habits}</div>
          </div>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <div style={{ color: '#64748b', fontSize: '14px' }}>Savings Goals</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{stats.goals}</div>
          </div>
        </div>
      </div>
    </div>
  );
}