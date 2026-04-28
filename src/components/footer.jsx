import React from 'react';
import { useSelector } from 'react-redux';

export default function Footer() {
  const { isAuthenticated } = useSelector(s => s.auth);
  if (!isAuthenticated) return null;

  return (
    <footer style={{
      padding: '20px 32px', borderTop: '1px solid rgba(255,255,255,0.05)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      fontFamily: "'DM Sans', sans-serif", color: '#334155', fontSize: '13px',
      background: '#0a0e1a',
    }}>
      <span>© 2024 VaultBank. All rights reserved.</span>
      <span style={{ display: 'flex', gap: 24 }}>
        <a href="#" style={{ color: '#334155', textDecoration: 'none' }}>Privacy</a>
        <a href="#" style={{ color: '#334155', textDecoration: 'none' }}>Terms</a>
        <a href="#" style={{ color: '#334155', textDecoration: 'none' }}>Support</a>
      </span>
    </footer>
  );
}