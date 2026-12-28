import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import Navbar from '../components/Navbar';

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [transactions, setTransactions] = useState([]);
  const [habits, setHabits] = useState([]);
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    API.get('/transactions').then(({ data }) => setTransactions(data)).catch(console.error);
    API.get('/habits').then(({ data }) => setHabits(data)).catch(console.error);
    API.get('/goals').then(({ data }) => setGoals(data)).catch(console.error);
  }, []);

  const income = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const investment = transactions.filter((t) => t.type === 'investment').reduce((s, t) => s + t.amount, 0);
  const netWorth = income - expense + investment;
  const completedHabits = habits.filter((h) => h.completedToday).length;

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: '950px', margin: '30px auto', padding: '0 16px' }}>
        <h1>Welcome, {user.name || 'User'}!</h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <div style={{ color: '#64748b', fontSize: '14px' }}>Total Income</div>
            <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#16a34a' }}>₹{income}</div>
          </div>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <div style={{ color: '#64748b', fontSize: '14px' }}>Total Expenses</div>
            <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#dc2626' }}>₹{expense}</div>
          </div>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <div style={{ color: '#64748b', fontSize: '14px' }}>Investments</div>
            <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#2563eb' }}>₹{investment}</div>
          </div>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <div style={{ color: '#64748b', fontSize: '14px' }}>Net Worth</div>
            <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#0f172a' }}>₹{netWorth}</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ marginTop: 0 }}>Habits Today</h3>
            <p>{completedHabits} of {habits.length} completed</p>
            <Link to="/habits" style={{ color: '#2563eb' }}>Manage Habits →</Link>
          </div>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ marginTop: 0 }}>Savings Goals</h3>
            <p>{goals.length} active goal(s)</p>
            <Link to="/goals" style={{ color: '#2563eb' }}>View Goals →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}