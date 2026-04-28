import { useEffect, useRef, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import { resetBank } from '../redux/bankSlice';
import { resetTransactions } from '../redux/transactionSlice';

const IDLE_TIMEOUT = 10 * 60 * 1000; // 10 minutes

export default function useIdleTimer(isAuthenticated) {
  const dispatch = useDispatch();
  const timerRef = useRef(null);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      dispatch(logout());
      dispatch(resetBank());
      dispatch(resetTransactions());
      window.location.href = '/login?reason=idle';
    }, IDLE_TIMEOUT);
  }, [dispatch]);

  useEffect(() => {
    if (!isAuthenticated) return;

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    events.forEach(e => window.addEventListener(e, resetTimer));
    resetTimer();

    return () => {
      events.forEach(e => window.removeEventListener(e, resetTimer));
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isAuthenticated, resetTimer]);
}