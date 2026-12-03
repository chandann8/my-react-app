import React, { useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function TextForm({ darkMode, showAlert }) {
  const [email, setEmail] = useState('');

  const trimmedEmail = email.trim();
  const hasInput = trimmedEmail.length > 0;
  const isEmailValid = EMAIL_REGEX.test(trimmedEmail);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isEmailValid) return;

    showAlert(`Successful email sent to ${trimmedEmail}.`, 'theme-warning');
    setEmail('');
  };

  const inputClass = hasInput
    ? isEmailValid
      ? 'form-control is-valid'
      : 'form-control is-invalid'
    : 'form-control';

  return (
    <div className={`card p-3 shadow-sm ${darkMode ? 'bg-dark text-light border-secondary' : ''}`}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="exampleFormControlInput1" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className={`${inputClass} ${darkMode ? 'bg-dark text-light border-secondary' : ''}`}
            id="exampleFormControlInput1"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={hasInput && !isEmailValid}
          />
          {hasInput && !isEmailValid && (
            <div className="invalid-feedback">
              Please enter a valid email address (e.g., name@example.com).
            </div>
          )}
          {hasInput && isEmailValid && (
            <div className="valid-feedback">Looks good!</div>
          )}
          <div className={`form-text ${darkMode ? 'text-secondary' : ''}`}>
            We’ll never share your email with anyone else.
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary mt-3 w-100"
          disabled={!isEmailValid}
        >
          Submit
        </button>
      </form>
    </div>
  );
}