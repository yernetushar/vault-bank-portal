import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../redux/authSlice';
import { resetBank } from '../../redux/bankSlice';
import { resetTransactions } from '../../redux/transactionSlice';
import Notification from '../notification/Notification';
import { showToast } from '../toaster/Toaster';
import './Navbar.css';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector(s => s.auth);

  if (!isAuthenticated) return null;

  const handleLogout = () => {
    dispatch(logout());
    dispatch(resetBank());
    dispatch(resetTransactions());
    showToast({ type: 'info', title: 'Logged Out', message: 'See you soon! Stay safe.' });
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate('/dashboard')}>
        <div className="navbar-logo">⬡</div>
        <span className="navbar-name">VaultBank</span>
      </div>
      <div className="navbar-right">
        <Notification />
        <div className="navbar-user">
          <div className="navbar-avatar">{user?.name?.[0]}</div>
          <div className="navbar-user-info">
            <span className="navbar-user-name">{user?.name}</span>
            <span className={`navbar-badge ${user?.role?.toLowerCase()}`}>{user?.role}</span>
          </div>
        </div>
        <button className="navbar-logout" onClick={handleLogout}>
          <span>↩</span> Logout
        </button>
      </div>
    </nav>
  );
}