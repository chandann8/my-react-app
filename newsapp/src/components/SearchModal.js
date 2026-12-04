import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar';

const API_BASE_URL = 'http://localhost/drupal/api/v1/news';

export default function SearchModal({ darkMode }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchProgress, setSearchProgress] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Auto-focus input when modal opens; reset state on close
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setResults([]);
      setError(null);
      setSearchProgress(0);
    }
  }, [open]);

  // Debounced search query with local modal loading bar + loading.gif
  useEffect(() => {
    const trimmed = query.trim();
    if (!open || !trimmed) {
      setResults([]);
      setLoading(false);
      setError(null);
      setSearchProgress(0);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const timer = setTimeout(async () => {
      setSearchProgress(20);

      try {
        const params = new URLSearchParams({
          category: 'general',
          q: trimmed,
          page: '1',
          limit: '8',
        });

        const minDelay = new Promise((resolve) => setTimeout(resolve, 350));
        const [response] = await Promise.all([
          fetch(`${API_BASE_URL}?${params.toString()}`, {
            signal: controller.signal,
          }),
          minDelay,
        ]);

        setSearchProgress(70);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        if (data.status !== 'ok') {
          throw new Error(data.message || 'Search failed.');
        }

        setResults(data.articles || []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setSearchProgress(100);
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, open]);

  const handleSelectArticle = (id) => {
    setOpen(false);
    navigate(`/news/${id}`);
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        type="button"
        className={`bd-search-trigger w-100 ${darkMode ? 'bd-search-dark' : ''}`}
        aria-haspopup="dialog"
        aria-label="Search news"
        onClick={() => setOpen(true)}
      >
        <svg
          className="bi bd-search-trigger-icon"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
        </svg>
        <span className="bd-search-trigger-label">Search news...</span>
      </button>

      {/* Search Dialog Overlay */}
      {open && (
        <div
          className="bd-search-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search news"
          onClick={() => setOpen(false)}
        >
          <div
            className={`bd-search-dialog position-relative shadow-lg ${
              darkMode
                ? 'bg-dark text-light border border-secondary'
                : 'bg-white text-dark'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal-only Top Loading Bar */}
            <LoadingBar
              color={darkMode ? '#38bdf8' : '#ef4444'}
              height={3}
              shadow={true}
              loaderSpeed={400}
              transitionTime={300}
              waitingTime={400}
              progress={searchProgress}
              onLoaderFinished={() => setSearchProgress(0)}
              containerStyle={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 10,
              }}
            />

            {/* Search Input Header */}
            <div className="p-3 border-bottom border-secondary-subtle d-flex align-items-center gap-2">
              <svg
                width="18"
                height="18"
                fill="currentColor"
                viewBox="0 0 16 16"
                className="text-secondary flex-shrink-0"
              >
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                className={`form-control border-0 shadow-none ${
                  darkMode ? 'bg-dark text-light' : 'bg-white text-dark'
                }`}
                placeholder="Search articles by title or description..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                className={`btn btn-sm ${
                  darkMode ? 'btn-outline-light' : 'btn-outline-secondary'
                }`}
                onClick={() => setOpen(false)}
              >
                Esc
              </button>
            </div>

            {/* Results Body */}
            <div className="p-3" style={{ maxHeight: '420px', overflowY: 'auto' }}>
              {loading && (
                <div className="d-flex flex-column align-items-center justify-content-center py-4">
                  <img
                    src={`${process.env.PUBLIC_URL}/loading.gif`}
                    alt="Searching..."
                    style={{ width: '48px', height: '48px' }}
                  />
                  <small className={darkMode ? 'text-white-50 mt-2' : 'text-muted mt-2'}>
                    Searching articles...
                  </small>
                </div>
              )}

              {!loading && error && (
                <div className="alert alert-danger mb-0">{error}</div>
              )}

              {!loading && !error && !query.trim() && (
                <p className={`text-center my-4 ${darkMode ? 'text-white-50' : 'text-muted'}`}>
                  Type a keyword to search news articles.
                </p>
              )}

              {!loading && !error && query.trim() && results.length === 0 && (
                <p className={`text-center my-4 ${darkMode ? 'text-white-50' : 'text-muted'}`}>
                  No results found for &quot;{query.trim()}&quot;.
                </p>
              )}

              {!loading && !error && results.length > 0 && (
                <div className="list-group list-group-flush">
                  {results.map((article) => (
                    <button
                      key={article.id}
                      type="button"
                      className={`list-group-item list-group-item-action d-flex align-items-center gap-3 text-start ${
                        darkMode
                          ? 'bg-dark text-light border-secondary'
                          : 'bg-white text-dark'
                      }`}
                      onClick={() => handleSelectArticle(article.id)}
                    >
                      {article.imageUrl && (
                        <img
                          src={article.imageUrl}
                          alt={article.title}
                          className="rounded flex-shrink-0"
                          style={{ width: '56px', height: '42px', objectFit: 'cover' }}
                        />
                      )}
                      <div className="overflow-hidden">
                        <div className="fw-semibold text-truncate">{article.title}</div>
                        <small className={darkMode ? 'text-white-50' : 'text-muted'}>
                          {article.category} &bull;{' '}
                          {new Date(article.publishedAt).toLocaleDateString()}
                        </small>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}