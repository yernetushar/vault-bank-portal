import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBankDetails } from '../../redux/bankSlice';
import './Profile.css';

function SkeletonLine({ width = '100%', height = 16 }) {
  return (
    <div style={{
      width, height, borderRadius: 8,
      background: 'linear-gradient(90deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 100%)',
      backgroundSize: '200% 100%',
      animation: 'skeleton-shimmer 1.5s infinite',
    }} />
  );
}

export default function Profile() {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const { balance, details, loading } = useSelector(s => s.bank);

  useEffect(() => {
    if (user && !balance) dispatch(fetchBankDetails(user.id));
  }, [user, dispatch, balance]);

  const info = [
    { label: 'Full Name', value: user?.name },
    { label: 'Username', value: `@${user?.username}` },
    { label: 'Email Address', value: user?.email },
    { label: 'Phone', value: user?.phone },
    { label: 'Role', value: user?.role },
    { label: 'Account Number', value: user?.accountNumber },
    { label: 'Member Since', value: user?.joinDate },
  ];

  const bankInfo = [
    { label: 'Bank Name', value: details?.bankName },
    { label: 'Branch', value: details?.branch },
    { label: 'IFSC Code', value: details?.ifsc },
    { label: 'Account Type', value: details?.accountType },
    { label: 'Current Balance', value: balance ? `₹${balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : null },
  ];

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar-lg">{user?.name?.[0]}</div>
        <div>
          <h1 className="profile-name">{user?.name}</h1>
          <span className={`profile-role-badge ${user?.role?.toLowerCase()}`}>{user?.role}</span>
          <p className="profile-account">{user?.accountNumber}</p>
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-section">
          <h3 className="profile-section-title">Personal Information</h3>
          {info.map(item => (
            <div key={item.label} className="profile-row">
              <span className="profile-row-label">{item.label}</span>
              <span className="profile-row-value">{item.value}</span>
            </div>
          ))}
        </div>

        <div className="profile-section">
          <h3 className="profile-section-title">Bank Details</h3>
          {bankInfo.map(item => (
            <div key={item.label} className="profile-row">
              <span className="profile-row-label">{item.label}</span>
              {loading
                ? <SkeletonLine width="140px" />
                : <span className="profile-row-value mono">{item.value}</span>
              }
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}