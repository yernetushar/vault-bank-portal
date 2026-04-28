import React from 'react';
import { MOCK_USERS } from '../redux/authSlice';

export default function AdminUsers() {
  return (
    <div style={{ padding: 36, fontFamily: "'DM Sans', sans-serif", maxWidth: 1000 }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: '#e2e8f0', marginBottom: 8, letterSpacing: '-0.03em' }}>User Management</h1>
      <p style={{ color: '#475569', marginBottom: 32, fontSize: 15 }}>All registered users in the system</p>
      <div style={{ display: 'grid', gap: 16 }}>
        {MOCK_USERS.map(u => (
          <div key={u.id} style={{
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 18, padding: '24px', display: 'flex', alignItems: 'center', gap: 24,
          }}>
            <div style={{ width: 56, height: 56, background: 'linear-gradient(135deg, #4f9cf9, #a78bfa)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800, color: '#fff', flexShrink: 0 }}>
              {u.name[0]}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                <span style={{ fontSize: 17, fontWeight: 700, color: '#e2e8f0' }}>{u.name}</span>
                <span style={{ padding: '2px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', background: u.role === 'ADMIN' ? 'rgba(167,139,250,0.2)' : 'rgba(79,156,249,0.2)', color: u.role === 'ADMIN' ? '#a78bfa' : '#4f9cf9' }}>{u.role}</span>
              </div>
              <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
                {[['@'+u.username, '◎'], [u.email, '✉'], [u.phone, '☎'], [u.accountNumber, '💳']].map(([v,i]) => (
                  <span key={v} style={{ color: '#64748b', fontSize: 13 }}>{i} {v}</span>
                ))}
              </div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <p style={{ margin: 0, fontSize: 11, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Member since</p>
              <p style={{ margin: '4px 0 0', fontSize: 14, color: '#64748b', fontWeight: 600 }}>{u.joinDate}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}