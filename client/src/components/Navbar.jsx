import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '14px 24px',
      background: '#1e293b',
      color: '#fff',
      fontFamily: 'sans-serif',
      flexWrap: 'wrap',
      gap: '12px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
        <Link to="/" style={{ color: '#38bdf8', fontWeight: 'bold', fontSize: '18px', textDecoration: 'none' }}>
          FinHabit
        </Link>
        <Link to="/" style={{ color: '#f8fafc', textDecoration: 'none' }}>Dashboard</Link>
        <Link to="/transactions" style={{ color: '#f8fafc', textDecoration: 'none' }}>Transactions</Link>
        <Link to="/habits" style={{ color: '#f8fafc', textDecoration: 'none' }}>Habits</Link>
        <Link to="/goals" style={{ color: '#f8fafc', textDecoration: 'none' }}>Goals</Link>
        <Link to="/analytics" style={{ color: '#f8fafc', textDecoration: 'none' }}>Analytics</Link>
        <Link to="/admin" style={{ color: '#f8fafc', textDecoration: 'none' }}>Admin</Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontSize: '14px', color: '#cbd5e1' }}>Hi, {user.name || 'User'}</span>
        <button
          onClick={handleLogout}
          style={{ padding: '6px 12px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}