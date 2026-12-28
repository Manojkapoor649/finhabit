import { useEffect, useState } from 'react';
import API from '../api';
import Navbar from '../components/Navbar';

export default function Habits() {
  const [habits, setHabits] = useState([]);
  const [form, setForm] = useState({ title: '', frequency: 'daily' });

  const loadHabits = async () => {
    try {
      const { data } = await API.get('/habits');
      setHabits(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadHabits();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await API.post('/habits', form);
      setForm({ title: '', frequency: 'daily' });
      loadHabits();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggle = async (id) => {
    try {
      await API.patch(`/habits/${id}/toggle`);
      loadHabits();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/habits/${id}`);
      loadHabits();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: '800px', margin: '30px auto', padding: '0 16px' }}>
        <h2>Financial Habit Tracker</h2>

        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', background: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
          <input
            type="text"
            placeholder="Habit (e.g. Save ₹200 daily, Track expenses)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1', flex: 1 }}
          />
          <select
            value={form.frequency}
            onChange={(e) => setForm({ ...form, frequency: e.target.value })}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
          <button type="submit" style={{ padding: '8px 16px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add Habit
          </button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {habits.map((h) => (
            <div
              key={h._id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#fff',
                padding: '16px',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
              }}
            >
              <div>
                <h3 style={{ margin: '0 0 4px', textDecoration: h.completedToday ? 'line-through' : 'none', color: h.completedToday ? '#64748b' : '#0f172a' }}>
                  {h.title}
                </h3>
                <span style={{ fontSize: '13px', color: '#64748b', textTransform: 'capitalize' }}>
                  {h.frequency} • Streak: <strong>{h.streak} 🔥</strong>
                </span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => handleToggle(h._id)}
                  style={{
                    padding: '6px 12px',
                    background: h.completedToday ? '#16a34a' : '#e2e8f0',
                    color: h.completedToday ? '#fff' : '#0f172a',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  {h.completedToday ? 'Completed ✓' : 'Mark Done'}
                </button>
                <button
                  onClick={() => handleDelete(h._id)}
                  style={{ padding: '6px 10px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {habits.length === 0 && (
            <p style={{ textAlign: 'center', color: '#64748b' }}>No habits yet. Add your first financial habit above!</p>
          )}
        </div>
      </div>
    </div>
  );
}