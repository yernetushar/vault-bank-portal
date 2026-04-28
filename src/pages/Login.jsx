import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { loginSuccess, clearLoginError } from '../redux/authSlice';
import { MOCK_USERS } from '../redux/authSlice';
import { showToast } from '../components/toaster/Toaster';
import Input from '../components/input';
import Loader from '../components/Loader';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector(s => s.auth);
  const [isLoading, setIsLoading] = useState(false);
  const [popup, setPopup] = useState(null);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true });
    if (searchParams.get('reason') === 'idle') {
      setPopup({ type: 'idle', title: 'Session Expired', msg: 'You were logged out due to inactivity. Please sign in again.' });
    }
    dispatch(clearLoginError());
  }, [isAuthenticated, navigate, searchParams, dispatch]);

  const formik = useFormik({
    initialValues: { username: '', password: '' },
    validationSchema: Yup.object({
      username: Yup.string().required('Username is required'),
      password: Yup.string().min(4, 'Minimum 4 characters').required('Password is required'),
    }),
    onSubmit: async (values) => {
      setIsLoading(true);
      await new Promise(r => setTimeout(r, 1400));
      const found = MOCK_USERS.find(
        u => u.username === values.username && u.password === values.password
      );
      const userExists = MOCK_USERS.find(u => u.username === values.username);

      setIsLoading(false);

      if (found) {
        dispatch(loginSuccess(found));
        showToast({
          type: 'success',
          title: `Welcome, ${found.name.split(' ')[0]}!`,
          message: `Logged in as ${found.role}`,
        });
        navigate('/dashboard');
      } else if (userExists) {
        setPopup({ type: 'wrong-pass', title: 'Wrong Password', msg: 'Incorrect password. Please check your credentials and try again.' });
      } else {
        setPopup({ type: 'not-found', title: 'User Not Found', msg: 'No account found with this username. Check your credentials or register a new account.' });
      }
    },
  });

  return (
    <div style={{
      minHeight: '100vh', background: '#0a0e1a', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      fontFamily: "'DM Sans', sans-serif", position: 'relative', overflow: 'hidden',
    }}>
      {/* BG blobs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: 600, height: 600, background: 'radial-gradient(circle, rgba(79,156,249,0.12) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: 600, height: 600, background: 'radial-gradient(circle, rgba(167,139,250,0.1) 0%, transparent 70%)', borderRadius: '50%' }} />
      </div>

      {/* Modal popup */}
      {popup && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{
            background: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20,
            padding: '36px', maxWidth: 380, width: '90%', textAlign: 'center',
            boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
            animation: 'fadeIn 0.3s ease',
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>{popup.type === 'not-found' ? '🔍' : popup.type === 'idle' ? '⏰' : '🔐'}</div>
            <h3 style={{ color: '#e2e8f0', margin: '0 0 12px', fontSize: 20, fontWeight: 700 }}>{popup.title}</h3>
            <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.6, margin: '0 0 24px' }}>{popup.msg}</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button onClick={() => setPopup(null)}
                style={{ padding: '10px 24px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#94a3b8', cursor: 'pointer', fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>
                Try Again
              </button>
              {popup.type === 'not-found' && (
                <button onClick={() => { setPopup(null); showToast({ type: 'info', message: 'Registration coming soon!' }); }}
                  style={{ padding: '10px 24px', background: 'linear-gradient(135deg, #4f9cf9, #a78bfa)', border: 'none', borderRadius: 12, color: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>
                  Register
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {isLoading && <Loader fullScreen text="Authenticating..." />}

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 440, padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{
            width: 64, height: 64, background: 'linear-gradient(135deg, #4f9cf9, #a78bfa)',
            borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, margin: '0 auto 20px',
          }}>⬡</div>
          <h1 style={{ color: '#e2e8f0', fontSize: 30, fontWeight: 800, margin: '0 0 8px', letterSpacing: '-0.03em' }}>VaultBank</h1>
          <p style={{ color: '#475569', fontSize: 15, margin: 0 }}>Sign in to your account</p>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 24, padding: '36px',
          boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
        }}>
          <form onSubmit={formik.handleSubmit}>
            <Input
              label="Username"
              name="username"
              value={formik.values.username}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.username}
              touched={formik.touched.username}
              placeholder="e.g. admin or user1"
              icon="◎"
            />
            <Input
              label="Password"
              name="password"
              type="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.password}
              touched={formik.touched.password}
              placeholder="Enter your password"
              icon="🔒"
            />
            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: '100%', padding: '15px', background: 'linear-gradient(135deg, #4f9cf9, #a78bfa)',
                border: 'none', borderRadius: 14, color: '#fff', fontSize: 16,
                fontWeight: 700, cursor: isLoading ? 'not-allowed' : 'pointer',
                fontFamily: "'DM Sans', sans-serif", transition: 'opacity 0.2s, transform 0.2s',
                opacity: isLoading ? 0.7 : 1, marginTop: 8,
              }}
              onMouseEnter={e => !isLoading && (e.currentTarget.style.transform = 'translateY(-1px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <span style={{ color: '#475569', fontSize: 14 }}>Don't have an account? </span>
            <button
              onClick={() => showToast({ type: 'info', title: 'Registration', message: 'Demo app — use test credentials below!' })}
              style={{ background: 'none', border: 'none', color: '#4f9cf9', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}
            >
              Register
            </button>
          </div>

          <div style={{ marginTop: 28, padding: '16px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12 }}>
            <p style={{ color: '#334155', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 10px' }}>Demo Credentials</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[{ label: 'Admin', u: 'admin', p: 'admin123' }, { label: 'User 1', u: 'user1', p: 'user123' }, { label: 'User 2', u: 'user2', p: 'user456' }].map(c => (
                <div key={c.u} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#475569', fontSize: 12 }}>{c.label}</span>
                  <button
                    type="button"
                    onClick={() => { formik.setFieldValue('username', c.u); formik.setFieldValue('password', c.p); }}
                    style={{ background: 'rgba(79,156,249,0.1)', border: '1px solid rgba(79,156,249,0.2)', borderRadius: 8, color: '#4f9cf9', fontSize: 11, padding: '4px 10px', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {c.u} / {c.p}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Mono&display=swap');
        @keyframes fadeIn { from { opacity:0; transform:scale(0.95); } to { opacity:1; transform:scale(1); } }
        * { box-sizing: border-box; }
        input::placeholder { color: #334155; }
      `}</style>
    </div>
  );
}