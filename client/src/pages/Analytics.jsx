import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import API from '../api';
import Navbar from '../components/Navbar';

const COLORS = ['#16a34a', '#dc2626', '#2563eb'];

export default function Analytics() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    API.get('/transactions')
      .then(({ data }) => setItems(data))
      .catch(console.error);
  }, []);

  const totalIncome = items.filter((i) => i.type === 'income').reduce((s, i) => s + i.amount, 0);
  const totalExpense = items.filter((i) => i.type === 'expense').reduce((s, i) => s + i.amount, 0);
  const totalInvestment = items.filter((i) => i.type === 'investment').reduce((s, i) => s + i.amount, 0);

  const summaryData = [
    { name: 'Income', value: totalIncome },
    { name: 'Expense', value: totalExpense },
    { name: 'Investment', value: totalInvestment },
  ];

  // Group expenses by category
  const categoryMap = {};
  items
    .filter((i) => i.type === 'expense')
    .forEach((i) => {
      categoryMap[i.category] = (categoryMap[i.category] || 0) + i.amount;
    });
  const categoryData = Object.entries(categoryMap).map(([category, amount]) => ({ category, amount }));

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: '950px', margin: '30px auto', padding: '0 16px' }}>
        <h2>Wealth Analytics</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ marginTop: 0 }}>Income vs Expense vs Investment</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={summaryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                  {summaryData.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ marginTop: 0 }}>Expenses by Category</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={categoryData}>
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}