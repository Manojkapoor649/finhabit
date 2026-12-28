import { useEffect, useState } from 'react';
import API from '../api';
import Navbar from '../components/Navbar';

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [form, setForm] = useState({ title: '', targetAmount: '', currentAmount: '' });

  const loadGoals = async () => {
    try {
      const { data } = await API.get('/goals');
      setGoals(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadGoals();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await API.post('/goals', {
        title: form.title,
        targetAmount: Number(form.targetAmount),
        currentAmount: Number(form.currentAmount || 0),
      });
      setForm({ title: '', targetAmount: '', currentAmount: '' });
      loadGoals();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddSavings = async (goal) => {
    const extra = Number(prompt(`Add savings to "${goal.title}" (₹):`, '500'));
    if (!extra || isNaN(extra)) return;
    try {
      await API.patch(`/goals/${goal._id}`, { currentAmount: goal.currentAmount + extra });
      loadGoals();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/goals/${id}`);
      loadGoals();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: '850px', margin: '30px auto', padding: '0 16px' }}>
        <h2>Savings Goals</h2>

        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', background: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
          <input
            type="text"
            placeholder="Goal Name (e.g. Emergency Fund)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1', flex: 1 }}
          />
          <input
            type="number"
            placeholder="Target (₹)"
            value={form.targetAmount}
            onChange={(e) => setForm({ ...form, targetAmount: e.target.value })}
            required
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1', width: '140px' }}
          />
          <input
            type="number"
            placeholder="Saved so far (₹)"
            value={form.currentAmount}
            onChange={(e) => setForm({ ...form, currentAmount: e.target.value })}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1', width: '140px' }}
          />
          <button type="submit" style={{ padding: '8px 16px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add Goal
          </button>
        </form>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {goals.map((g) => {
            const pct = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
            return (
              <div key={g._id} style={{ background: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ margin: '0 0 8px' }}>{g.title}</h3>
                <p style={{ margin: '0 0 8px', fontSize: '14px', color: '#475569' }}>
                  ₹{g.currentAmount} / ₹{g.targetAmount} ({pct}%)
                </p>
                <div style={{ background: '#e2e8f0', borderRadius: '99px', height: '10px', overflow: 'hidden', marginBottom: '12px' }}>
                  <div style={{ width: `${pct}%`, background: '#16a34a', height: '100%' }} />
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => handleAddSavings(g)} style={{ padding: '6px 10px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>
                    + Add Money
                  </button>
                  <button onClick={() => handleDelete(g._id)} style={{ padding: '6px 10px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
          {goals.length === 0 && (
            <p style={{ color: '#64748b' }}>No savings goals yet. Create one above!</p>
          )}
        </div>
      </div>
    </div>
  );
}