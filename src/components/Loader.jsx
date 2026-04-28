import React from 'react';
import './Loader.css';

export default function Loader({ fullScreen = false, text = 'Loading...' }) {
  if (fullScreen) {
    return (
      <div className="loader-fullscreen">
        <div className="loader-content">
          <div className="loader-ring">
            <div /><div /><div /><div />
          </div>
          <p className="loader-text">{text}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="loader-inline">
      <div className="loader-ring small">
        <div /><div /><div /><div />
      </div>
    </div>
  );
}