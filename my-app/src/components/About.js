import React, { useState } from 'react';

const ACCORDION_ITEMS = [
  {
    id: 'what-is-quickreach',
    title: 'What is QuickReach?',
    content:
      'QuickReach is a lightweight, responsive React web application designed for fast, frictionless user engagement. It demonstrates clean component architecture, client-side routing, and instant visual feedback without unnecessary bloat.',
  },
  {
    id: 'key-features',
    title: 'Key Features',
    content:
      'Built-in real-time email validation using regex patterns, dynamic auto-dismissing alert banners, seamless light and dark theme switching, and single-page navigation powered by React Router.',
  },
  {
    id: 'accessibility-ux',
    title: 'Accessibility & User Experience',
    content:
      'Every interactive element—from the theme toggle switch and validation feedback to the dismissible alerts—uses semantic HTML and ARIA attributes so keyboard and screen-reader users get the same smooth experience.',
  },
  {
    id: 'privacy',
    title: 'Privacy & Data Handling',
    content:
      'Your email address is validated locally in your browser and is never shared with third parties. All state is managed cleanly on the client side for immediate responsiveness.',
  },
];

export default function About({ darkMode }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div
      className={`card shadow w-100 ${
        darkMode ? 'bg-dark text-light border-secondary' : 'bg-white border-0'
      }`}
      style={{
        maxWidth: '640px',
        transition: 'background-color 0.35s ease, color 0.35s ease, border-color 0.35s ease',
      }}
    >
      <div className="card-body p-4">
        <h4 className="card-title mb-2">About QuickReach</h4>
        <p className={`mb-4 ${darkMode ? 'text-light-emphasis' : 'text-muted'}`}>
          Learn more about how QuickReach is built, the features under the hood,
          and how it keeps user interactions fast and accessible.
        </p>

        <div className="d-flex flex-column gap-3" id="aboutAccordion">
          {ACCORDION_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={item.id}>
                <button
                  type="button"
                  className="btn btn-primary w-100 d-flex justify-content-between align-items-center text-start"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={`collapse-${item.id}`}
                >
                  <span>{item.title}</span>
                  <span
                    className="fw-bold fs-5 lh-1"
                    style={{
                      display: 'inline-block',
                      transition: 'transform 0.3s ease',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {/* Smooth Grid Collapse Wrapper */}
                <div
                  id={`collapse-${item.id}`}
                  aria-hidden={!isOpen}
                  style={{
                    display: 'grid',
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    opacity: isOpen ? 1 : 0,
                    transition: 'grid-template-rows 0.35s ease, opacity 0.3s ease',
                  }}
                >
                  <div style={{ overflow: 'hidden' }}>
                    <div
                      className={`mt-2 p-3 rounded border ${
                        darkMode
                          ? 'bg-black bg-opacity-25 text-light-emphasis border-secondary'
                          : 'bg-light text-muted border-light-subtle'
                      }`}
                    >
                      {item.content}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}