import React, { useState } from 'react';
import TextForm from './TextForm';

export default function Home({ darkMode, showAlert }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <div
        className={`card text-center shadow w-100 ${
          darkMode ? 'bg-dark text-light border-secondary' : 'bg-white border-0'
        }`}
        style={{
          maxWidth: '460px',
          transition: 'background-color 0.35s ease, color 0.35s ease, border-color 0.35s ease',
        }}
      >
        <div className="card-body p-4">
          <h5 className="card-title">Welcome</h5>
          <p className={`card-text ${darkMode ? 'text-light-emphasis' : 'text-muted'}`}>
            This is a static JSX component styled with Bootstrap CDN classes.
          </p>

          <buttong
            type="button"
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
            aria-expanded={showForm}
            aria-controls="homeTextForm"
          >
            {showForm ? 'Hide Form' : 'Learn More'}
          </buttong>
        </div>
      </div>

      {/* Smooth Grid Collapse Wrapper */}
      <div
        id="homeTextForm"
        className="w-100"
        aria-hidden={!showForm}
        style={{
          maxWidth: '460px',
          display: 'grid',
          gridTemplateRows: showForm ? '1fr' : '0fr',
          opacity: showForm ? 1 : 0,
          transition: 'grid-template-rows 0.35s ease, opacity 0.3s ease',
        }}
      >
        <div style={{ overflow: 'hidden' }}>
          <div className="mt-4">
            <TextForm darkMode={darkMode} showAlert={showAlert} />
          </div>
        </div>
      </div>
    </>
  );
}