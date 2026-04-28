import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: '#0a0e1a', fontFamily: "'DM Sans', sans-serif", flexDirection: 'column', gap: 24
        }}>
          <div style={{ fontSize: 64 }}>⚠️</div>
          <h1 style={{ color: '#e2e8f0', fontSize: 28, margin: 0 }}>Something Went Wrong</h1>
          <p style={{ color: '#64748b', fontSize: 15, margin: 0, maxWidth: 400, textAlign: 'center' }}>
            An unexpected error occurred inside the application. Please refresh the page.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '12px 32px', background: '#4f9cf9', border: 'none', borderRadius: '12px',
              color: '#fff', fontSize: '15px', fontWeight: '600', cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif"
            }}
          >
            Refresh Page
          </button>
          {process.env.NODE_ENV === 'development' && (
            <pre style={{ color: '#f87171', fontSize: 12, background: 'rgba(248,113,113,0.1)', padding: 16, borderRadius: 8, maxWidth: 600, overflow: 'auto' }}>
              {this.state.error?.toString()}
            </pre>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}