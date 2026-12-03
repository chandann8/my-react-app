import React from 'react';

export default function Alert({ alert, onClose }) {
  if (!alert) return null;

  return (
    <div className="container mt-3">
      <div
        className={`alert ${alert.type || 'theme-warning'} d-flex align-items-center mb-0`}
        role="alert"
      >
        <p className="mb-0">{alert.message}</p>
        <button
          type="button"
          className="btn-close ms-auto"
          aria-label="Close"
          onClick={onClose}
        ></button>
      </div>
    </div>
  );
}