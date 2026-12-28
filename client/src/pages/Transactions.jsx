import { useEffect, useState } from 'react';
import API from '../api';
import Navbar from '../components/Navbar';

export default function Transactions() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ type: 'expense', category: 'Food', amount: '', description: '' });

  const loadTransactions = async () => {
    try {
      const { data } = await API.get('/transactions');
      setItems(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await API.post('/transactions', { ...form, amount: Number(form.amount) });
      setForm({ type: 'expense', category: 'Food', amount: '', description: '' });
      loadTransactions();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/transactions/${id}`);
      loadTransactions();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: '900px', margin: '30px auto', padding: '0 16px' }}>
        <h2>Expense, Income & Investment Tracker</h2>

        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', background: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
            <option value="investment">Investment</option>
          </select>
          <input
            type="text"
            placeholder="Category (e.g. Food, Salary, Rent)"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1', flex: 1 }}
          />
          <input
            type="number"
            placeholder="Amount (₹)"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1', width: '130px' }}
          />
          <input
            type="text"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1', flex: 1 }}
          />
          <button type="submit" style={{ padding: '8px 16px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add
          </button>
        </form>

        <div style={{ background: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ background: '#f1f5f9' }}>
              <tr>
                <th style={{ padding: '12px' }}>Type</th>
                <th style={{ padding: '12px' }}>Category</th>
                <th style={{ padding: '12px' }}>Description</th>
                <th style={{ padding: '12px' }}>Amount</th>
                <th style={{ padding: '12px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id} style={{ borderTop: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '12px', textTransform: 'capitalize', fontWeight: 'bold', color: item.type === 'income' ? '#16a34a' : item.type === 'investment' ? '#2563eb' : '#dc2626' }}>
                    {item.type}
                  </td>
                  <td style={{ padding: '12px' }}>{item.category}</td>
                  <td style={{ padding: '12px', color: '#64748b' }}>{item.description || '-'}</td>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>₹{item.amount}</td>
                  <td style={{ padding: '12px' }}>
                    <button onClick={() => handleDelete(item._id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer' }}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>
                    No transactions yet. Add your first income, expense, or investment above!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}