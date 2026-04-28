import React, { useState } from 'react';

export default function Input({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder,
  icon,
  ...rest
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
  const hasError = touched && error;

  return (
    <div className="input-group" style={{ marginBottom: '20px', width: '100%' }}>
      {label && (
        <label htmlFor={name} style={{
          display: 'block', marginBottom: '8px', fontSize: '13px',
          fontWeight: '600', color: '#94a3b8', letterSpacing: '0.06em',
          textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif"
        }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {icon && (
          <span style={{
            position: 'absolute', left: '16px', top: '50%',
            transform: 'translateY(-50%)', color: '#475569', fontSize: '16px', pointerEvents: 'none'
          }}>
            {icon}
          </span>
        )}
        <input
          id={name}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          {...rest}
          style={{
            width: '100%', padding: `14px ${isPassword ? '48px' : '16px'} 14px ${icon ? '44px' : '16px'}`,
            background: 'rgba(255,255,255,0.04)', border: `1px solid ${hasError ? '#f87171' : 'rgba(255,255,255,0.1)'}`,
            borderRadius: '12px', color: '#e2e8f0', fontSize: '15px',
            fontFamily: "'DM Sans', sans-serif", outline: 'none', boxSizing: 'border-box',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
          onFocus={e => {
            e.target.style.borderColor = hasError ? '#f87171' : '#4f9cf9';
            e.target.style.boxShadow = `0 0 0 3px ${hasError ? 'rgba(248,113,113,0.15)' : 'rgba(79,156,249,0.15)'}`;
          }}
          onBlurCapture={e => {
            e.target.style.borderColor = hasError ? '#f87171' : 'rgba(255,255,255,0.1)';
            e.target.style.boxShadow = 'none';
          }}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(s => !s)}
            style={{
              position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', cursor: 'pointer', color: '#475569',
              fontSize: '18px', padding: '4px', display: 'flex', alignItems: 'center',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#94a3b8'}
            onMouseLeave={e => e.currentTarget.style.color = '#475569'}
          >
            {showPassword ? '🙈' : '👁'}
          </button>
        )}
      </div>
      {hasError && (
        <p style={{
          marginTop: '6px', fontSize: '12px', color: '#f87171',
          fontFamily: "'DM Sans', sans-serif", display: 'flex', alignItems: 'center', gap: '4px'
        }}>
          ⚠ {error}
        </p>
      )}
    </div>
  );
}