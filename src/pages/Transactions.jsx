import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTransactions, doTransaction } from '../redux/transactionSlice';
import { updateBalance } from '../redux/bankSlice';
import { showToast } from '../components/toaster/Toaster';
import Loader from '../components/Loader';

function SkeletonRow() {
  return (
    <tr>
      {[1,2,3,4,5].map(i => (
        <td key={i} style={{ padding: '16px' }}>
          <div style={{ height: 14, borderRadius: 8, background: 'rgba(255,255,255,0.07)', animation: 'skeleton-shimmer 1.5s infinite', backgroundSize: '200% 100%', width: `${[60,80,50,70,40][i-1]}%` }} />
        </td>
      ))}
    </tr>
  );
}

export default function Transactions() {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const { list, loading, txLoading } = useSelector(s => s.transactions);
  const { balance } = useSelector(s => s.bank);
  const [form, setForm] = useState({ type: 'DEPOSIT', amount: '', description: '' });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (user) dispatch(fetchTransactions(user.id));
  }, [user, dispatch]);

  const isAdmin = user?.role === 'ADMIN';

  const handleTx = async (e) => {
    e.preventDefault();
    if (!form.amount || parseFloat(form.amount) <= 0) {
      showToast({ type: 'error', message: 'Enter a valid amount' });
      return;
    }
    if (form.type === 'WITHDRAW' && parseFloat(form.amount) > balance) {
      showToast({ type: 'error', title: 'Insufficient Funds', message: 'You cannot withdraw more than your balance.' });
      return;
    }
    const result = await dispatch(doTransaction({ userId: user.id, ...form, amount: parseFloat(form.amount) }));
    if (result.meta.requestStatus === 'fulfilled') {
      const delta = form.type === 'DEPOSIT' ? parseFloat(form.amount) : -parseFloat(form.amount);
      dispatch(updateBalance((balance || 0) + delta));
      showToast({
        type: 'success',
        title: 'Transaction Successful',
        message: `${form.type === 'DEPOSIT' ? 'Deposited' : 'Withdrawn'} ₹${parseFloat(form.amount).toLocaleString('en-IN')}`,
      });
      setForm({ type: 'DEPOSIT', amount: '', description: '' });
      setShowForm(false);
    }
  };

  const styles = {
    page: { padding: 36, maxWidth: 1000, fontFamily: "'DM Sans', sans-serif" },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
    title: { fontSize: 28, fontWeight: 800, color: '#e2e8f0', margin: 0, letterSpacing: '-0.03em' },
    btn: (primary) => ({
      padding: '11px 24px', borderRadius: 12, border: 'none', cursor: 'pointer',
      fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14,
      background: primary ? 'linear-gradient(135deg, #4f9cf9, #a78bfa)' : 'rgba(255,255,255,0.06)',
      color: primary ? '#fff' : '#94a3b8',
      transition: 'opacity 0.2s',
    }),
    table: { width: '100%', borderCollapse: 'collapse', fontSize: 14 },
    th: { textAlign: 'left', padding: '12px 16px', color: '#475569', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', borderBottom: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.04)' },
    td: { padding: '15px 16px', borderBottom: '1px solid rgba(255,255,255,0.04)', color: '#94a3b8', verticalAlign: 'middle' },
  };

  return (
    <div style={styles.page}>
      {txLoading && <Loader fullScreen text="Processing..." />}

      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Transactions</h1>
          <p style={{ color: '#475569', margin: '6px 0 0', fontSize: 15 }}>
            {isAdmin ? 'All transaction logs across the system' : 'Your complete transaction history'}
          </p>
        </div>
        {!isAdmin && (
          <button style={styles.btn(true)} onClick={() => setShowForm(s => !s)}>
            {showForm ? '✕ Cancel' : '+ New Transaction'}
          </button>
        )}
      </div>

      {!isAdmin && showForm && (
        <form onSubmit={handleTx} style={{
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 18, padding: 28, marginBottom: 28,
          display: 'grid', gridTemplateColumns: '1fr 1fr 2fr auto', gap: 16, alignItems: 'end',
        }}>
          <div>
            <label style={{ display: 'block', color: '#475569', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Type</label>
            <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
              style={{ width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#e2e8f0', fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>
              <option value="DEPOSIT">Deposit</option>
              <option value="WITHDRAW">Withdraw</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', color: '#475569', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Amount (₹)</label>
            <input type="number" min="1" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} placeholder="0.00"
              style={{ width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#e2e8f0', fontSize: 14, fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ display: 'block', color: '#475569', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Description</label>
            <input type="text" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="e.g. Salary credit"
              style={{ width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#e2e8f0', fontSize: 14, fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box' }} />
          </div>
          <button type="submit" style={styles.btn(true)}>Submit</button>
        </form>
      )}

      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, overflow: 'hidden' }}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Type</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? [1,2,3,4,5].map(i => <SkeletonRow key={i} />)
              : list.map(t => (
                <tr key={t.id} style={{ cursor: 'default' }}>
                  <td style={styles.td}>
                    <span style={{
                      padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700,
                      background: t.type === 'DEPOSIT' ? 'rgba(52,211,153,0.15)' : 'rgba(248,113,113,0.15)',
                      color: t.type === 'DEPOSIT' ? '#34d399' : '#f87171',
                    }}>
                      {t.type === 'DEPOSIT' ? '↑ DEPOSIT' : '↓ WITHDRAW'}
                    </span>
                  </td>
                  <td style={styles.td}>{t.description}</td>
                  <td style={{ ...styles.td, fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700, color: t.type === 'DEPOSIT' ? '#34d399' : '#f87171' }}>
                    {t.type === 'DEPOSIT' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                  </td>
                  <td style={styles.td}>{t.date}</td>
                  <td style={styles.td}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#34d399', display: 'inline-block' }} />
                      <span style={{ fontSize: 12, color: '#34d399', fontWeight: 600 }}>{t.status}</span>
                    </span>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
        {!loading && list.length === 0 && (
          <div style={{ textAlign: 'center', padding: '48px', color: '#475569' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
            <p style={{ margin: 0, fontSize: 15 }}>No transactions yet</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes skeleton-shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
        select option { background: #111827; }
      `}</style>
    </div>
  );
}