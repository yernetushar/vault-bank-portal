import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { markNotificationsRead, clearNotifications } from '../../redux/transactionSlice';

export default function Notification() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const { notifications } = useSelector(s => s.transactions);
  const ref = useRef();
  const unread = notifications.filter(n => !n.read).length;

  useEffect(() => {
    function handle(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => { setOpen(o => !o); if (!open) dispatch(markNotificationsRead()); }}
        style={{
          position: 'relative', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '12px', padding: '10px', cursor: 'pointer', color: '#94a3b8',
          fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s', width: 44, height: 44,
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#e2e8f0'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#94a3b8'; }}
      >
        🔔
        {unread > 0 && (
          <span style={{
            position: 'absolute', top: '6px', right: '6px', width: '16px', height: '16px',
            background: '#f87171', borderRadius: '50%', fontSize: '10px', fontWeight: '700',
            color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'DM Sans', sans-serif",
          }}>
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div style={{
          position: 'absolute', top: '56px', right: 0, width: '340px',
          background: '#111827', border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '16px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          zIndex: 1000, overflow: 'hidden', fontFamily: "'DM Sans', sans-serif",
        }}>
          <div style={{
            padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <span style={{ fontWeight: '700', color: '#e2e8f0', fontSize: '15px' }}>Notifications</span>
            {notifications.length > 0 && (
              <button onClick={() => dispatch(clearNotifications())}
                style={{ background: 'none', border: 'none', color: '#475569', fontSize: '12px', cursor: 'pointer' }}>
                Clear all
              </button>
            )}
          </div>
          <div style={{ maxHeight: '360px', overflowY: 'auto' }}>
            {notifications.length === 0 ? (
              <div style={{ padding: '32px', textAlign: 'center', color: '#475569' }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>🔕</div>
                <p style={{ margin: 0, fontSize: 14 }}>No notifications yet</p>
              </div>
            ) : (
              notifications.map(n => (
                <div key={n.id} style={{
                  padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)',
                  background: n.read ? 'transparent' : 'rgba(79,156,249,0.05)',
                  display: 'flex', gap: 12, alignItems: 'flex-start',
                }}>
                  <span style={{ fontSize: 20 }}>{n.type === 'DEPOSIT' ? '💰' : '💸'}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: 14, color: '#e2e8f0', fontWeight: 600 }}>{n.message}</p>
                    <p style={{ margin: '2px 0 0', fontSize: 12, color: '#64748b' }}>{n.description} · {n.time}</p>
                  </div>
                  {!n.read && <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4f9cf9', flexShrink: 0, marginTop: 5 }} />}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}