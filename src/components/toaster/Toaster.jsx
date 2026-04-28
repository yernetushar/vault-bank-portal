import React, { useEffect } from 'react';
import './Toaster.css';

let toasterInstance = null;

export function showToast({ message, type = 'info', duration = 3500, title }) {
  if (toasterInstance) toasterInstance.addToast({ message, type, duration, title });
}

export default class Toaster extends React.Component {
  constructor(props) {
    super(props);
    this.state = { toasts: [] };
    toasterInstance = this;
  }

  componentWillUnmount() {
    toasterInstance = null;
  }

  addToast = ({ message, type, duration, title }) => {
    const id = Date.now();
    this.setState(s => ({ toasts: [...s.toasts, { id, message, type, duration, title }] }));
    setTimeout(() => this.removeToast(id), duration || 3500);
  };

  removeToast = (id) => {
    this.setState(s => ({ toasts: s.toasts.filter(t => t.id !== id) }));
  };

  render() {
    const { toasts } = this.state;
    return (
      <div className="toaster-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            <div className="toast-icon">
              {toast.type === 'success' && '✓'}
              {toast.type === 'error' && '✕'}
              {toast.type === 'warning' && '⚠'}
              {toast.type === 'info' && 'ℹ'}
            </div>
            <div className="toast-body">
              {toast.title && <span className="toast-title">{toast.title}</span>}
              <span className="toast-message">{toast.message}</span>
            </div>
            <button className="toast-close" onClick={() => this.removeToast(toast.id)}>×</button>
          </div>
        ))}
      </div>
    );
  }
}