import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

const USER_LINKS = [
  { label: 'Dashboard', icon: '⊞', path: '/dashboard' },
  { label: 'Transactions', icon: '⇄', path: '/transactions' },
  { label: 'Profile', icon: '◎', path: '/profile' },
];

const ADMIN_LINKS = [
  { label: 'Dashboard', icon: '⊞', path: '/dashboard' },
  { label: 'User List', icon: '◉', path: '/admin/users' },
  { label: 'Transaction Logs', icon: '⇄', path: '/admin/logs' },
  { label: 'Profile', icon: '◎', path: '/profile' },
];

export default function Sidebar() {
  const { user, isAuthenticated } = useSelector(s => s.auth);
  const navigate = useNavigate();
  const location = useLocation();

  if (!isAuthenticated) return null;

  const links = user?.role === 'ADMIN' ? ADMIN_LINKS : USER_LINKS;

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {links.map(link => (
          <button
            key={link.path}
            className={`sidebar-link ${location.pathname === link.path ? 'active' : ''}`}
            onClick={() => navigate(link.path)}
          >
            <span className="sidebar-icon">{link.icon}</span>
            <span className="sidebar-label">{link.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-version">v2.4.1</div>
    </aside>
  );
}