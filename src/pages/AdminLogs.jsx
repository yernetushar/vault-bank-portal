import React from 'react';

const ALL_TX = [
  { user: 'Arjun Sharma', type: 'DEPOSIT', amount: 500000, desc: 'System Credit', date: '2024-11-01' },
  { user: 'Priya Mehta', type: 'DEPOSIT', amount: 45000, desc: 'Salary Credit', date: '2024-11-01' },
  { user: 'Rohan Verma', type: 'DEPOSIT', amount: 60000, desc: 'Salary Credit', date: '2024-11-01' },
  { user: 'Priya Mehta', type: 'WITHDRAW', amount: 12000, desc: 'Rent Payment', date: '2024-11-03' },
  { user: 'Arjun Sharma', type: 'WITHDRAW', amount: 25000, desc: 'Admin Expense', date: '2024-11-05' },
  { user: 'Rohan Verma', type: 'WITHDRAW', amount: 15000, desc: 'House Rent', date: '2024-11-02' },
  { user: 'Priya Mehta', type: 'WITHDRAW', amount: 3500, desc: 'Grocery', date: '2024-11-07' },
  { user: 'Rohan Verma', type: 'DEPOSIT', amount: 10000, desc: 'Bonus', date: '2024-11-08' },
  { user: 'Arjun Sharma', type: 'DEPOSIT', amount: 1000000, desc: 'Budget Allocation', date: '2024-11-10' },
];

export default function AdminLogs() {
  const th = { textAlign: 'left', padding: '12px 16px', color: '#475569', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', borderBottom: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.04)' };
  const td = { padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,0.04)', color: '#94a3b8', fontSize: 14 };
  return (
    <div style={{ padding: 36, fontFamily: "'DM Sans', sans-serif", maxWidth: 1000 }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: '#e2e8f0', marginBottom: 8, letterSpacing: '-0.03em' }}>Transaction Logs</h1>
      <p style={{ color: '#475569', marginBottom: 32, fontSize: 15 }}>System-wide transaction activity</p>
      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={th}>User</th><th style={th}>Type</th><th style={th}>Amount</th><th style={th}>Description</th><th style={th}>Date</th>
            </tr>
          </thead>
          <tbody>
            {ALL_TX.map((t, i) => (
              <tr key={i}>
                <td style={td}>{t.user}</td>
                <td style={td}>
                  <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700, background: t.type === 'DEPOSIT' ? 'rgba(52,211,153,0.15)' : 'rgba(248,113,113,0.15)', color: t.type === 'DEPOSIT' ? '#34d399' : '#f87171' }}>
                    {t.type}
                  </span>
                </td>
                <td style={{ ...td, fontFamily: "'Space Mono', monospace", fontWeight: 700, color: t.type === 'DEPOSIT' ? '#34d399' : '#f87171' }}>
                  {t.type === 'DEPOSIT' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                </td>
                <td style={td}>{t.desc}</td>
                <td style={td}>{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}