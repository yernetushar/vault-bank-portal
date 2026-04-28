import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBankDetails } from '../../redux/bankSlice';
import { fetchTransactions } from '../../redux/transactionSlice';
import { MOCK_USERS } from '../../redux/authSlice';
import './Dashboard.css';

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-line short" />
      <div className="skeleton-line long" />
      <div className="skeleton-line medium" />
    </div>
  );
}

function StatCard({ label, value, icon, color, loading }) {
  if (loading) return <SkeletonCard />;
  return (
    <div className="stat-card" style={{ '--card-accent': color }}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value}</span>
      </div>
    </div>
  );
}

function AdminUserTable({ users }) {
  return (
    <div className="admin-table-wrap">
      <h3 className="section-title">Registered Users</h3>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th><th>Role</th><th>Account</th><th>Email</th><th>Joined</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td><span className="table-avatar">{u.name[0]}</span>{u.name}</td>
              <td><span className={`role-badge ${u.role.toLowerCase()}`}>{u.role}</span></td>
              <td className="mono">{u.accountNumber}</td>
              <td>{u.email}</td>
              <td>{u.joinDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const { balance, loading: bankLoading } = useSelector(s => s.bank);
  const { list: transactions, loading: txLoading } = useSelector(s => s.transactions);

  useEffect(() => {
    if (user) {
      dispatch(fetchBankDetails(user.id));
      dispatch(fetchTransactions(user.id));
    }
  }, [user, dispatch]);

  const totalDeposits = transactions.filter(t => t.type === 'DEPOSIT').reduce((s, t) => s + t.amount, 0);
  const totalWithdrawals = transactions.filter(t => t.type === 'WITHDRAW').reduce((s, t) => s + t.amount, 0);
  const loading = bankLoading || txLoading;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-greeting">
            Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0]}</span> 👋
          </h1>
          <p className="dashboard-sub">
            {user?.role === 'ADMIN'
              ? 'Here\'s your system overview for today.'
              : 'Here\'s a summary of your account activity.'}
          </p>
        </div>
        <div className={`role-pill ${user?.role?.toLowerCase()}`}>{user?.role}</div>
      </div>

      <div className="stats-grid">
        <StatCard
          label="Account Balance"
          value={loading ? '—' : `₹${balance?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
          icon="💳"
          color="#4f9cf9"
          loading={loading}
        />
        <StatCard
          label="Total Deposits"
          value={loading ? '—' : `₹${totalDeposits.toLocaleString('en-IN')}`}
          icon="💰"
          color="#34d399"
          loading={loading}
        />
        <StatCard
          label="Total Withdrawals"
          value={loading ? '—' : `₹${totalWithdrawals.toLocaleString('en-IN')}`}
          icon="💸"
          color="#f87171"
          loading={loading}
        />
        <StatCard
          label="Transactions"
          value={loading ? '—' : transactions.length}
          icon="📊"
          color="#a78bfa"
          loading={loading}
        />
      </div>

      {user?.role === 'ADMIN' ? (
        <AdminUserTable users={MOCK_USERS} />
      ) : (
        <div className="recent-section">
          <h3 className="section-title">Recent Transactions</h3>
          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[1,2,3].map(i => <SkeletonCard key={i} />)}
            </div>
          ) : transactions.slice(0, 4).map(t => (
            <div key={t.id} className="tx-row">
              <span className={`tx-type-dot ${t.type.toLowerCase()}`} />
              <div className="tx-info">
                <span className="tx-desc">{t.description}</span>
                <span className="tx-date">{t.date}</span>
              </div>
              <span className={`tx-amount ${t.type.toLowerCase()}`}>
                {t.type === 'DEPOSIT' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}