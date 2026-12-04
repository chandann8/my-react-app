import React, { useState, useEffect, useRef } from 'react';
import NewsItem from './NewsItem';
import Spinner from './Spinner';

const API_BASE_URL = 'http://localhost/drupal/api/v1/news';
const PAGE_SIZE = 6;

const CATEGORY_MAP = {
  Home: 'general',
  Business: 'business',
  Technology: 'technology',
  Sports: 'sports',
};

export default function News({ category = 'Home', darkMode, setProgress }) {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const observerTarget = useRef(null);

  // Reset feed when switching categories
  useEffect(() => {
    setArticles([]);
    setPage(1);
    setTotalPages(1);
    setError(null);
  }, [category]);

  // Show Back to Top button after scrolling down 300px
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch articles for the current page
  useEffect(() => {
    const controller = new AbortController();

    async function fetchNews() {
      setProgress?.(20);
      if (page === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      setError(null);

      const apiCategory = CATEGORY_MAP[category] || 'general';
      const url = `${API_BASE_URL}?category=${apiCategory}&page=${page}&limit=${PAGE_SIZE}`;

      try {
        const minDelay = new Promise((resolve) => setTimeout(resolve, 350));
        const [response] = await Promise.all([
          fetch(url, { signal: controller.signal }),
          minDelay,
        ]);

        setProgress?.(70);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        if (data.status !== 'ok') {
          throw new Error(data.message || 'Failed to fetch news from Drupal.');
        }

        const fetchedArticles = data.articles || [];
        setTotalPages(data.totalPages || 1);

        setArticles((prev) => {
          if (page === 1) return fetchedArticles;
          const existingIds = new Set(prev.map((item) => item.id));
          const uniqueNew = fetchedArticles.filter(
            (item) => !existingIds.has(item.id)
          );
          return [...prev, ...uniqueNew];
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setProgress?.(100);
          setLoading(false);
          setLoadingMore(false);
        }
      }
    }

    fetchNews();

    return () => controller.abort();
  }, [category, page, setProgress]);

  // Observe the bottom sentinel to trigger the next page
  useEffect(() => {
    const target = observerTarget.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (
          entry.isIntersecting &&
          !loading &&
          !loadingMore &&
          page < totalPages
        ) {
          setPage((prev) => prev + 1);
        }
      },
      { rootMargin: '150px' }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [loading, loadingMore, page, totalPages]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container my-4 news-page-enter">
      {/* Initial Page Load Spinner */}
      {loading && <Spinner />}

      {error && (
        <div className="alert alert-danger text-center" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && articles.length === 0 && (
        <div className="alert alert-info text-center" role="alert">
          No articles found in {category}.
        </div>
      )}

      {!loading && articles.length > 0 && (
        <>
          <div
            className="news-page-enter"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {articles.map((article) => (
              <NewsItem
                key={article.id}
                id={article.id}
                title={article.title}
                description={article.description || 'No description available.'}
                imageUrl={article.imageUrl}
                newsUrl={article.newsUrl}
                author={article.author}
                publishedAt={article.publishedAt}
                darkMode={darkMode}
              />
            ))}
          </div>

          {/* Bottom Sentinel + Infinite Scroll Loader */}
          <div ref={observerTarget} className="py-4 text-center">
            {loadingMore && (
              <div className="d-flex flex-column align-items-center justify-content-center">
                <img
                  src={`${process.env.PUBLIC_URL}/loading.gif`}
                  alt="Loading more articles..."
                  style={{ width: '48px', height: '48px' }}
                />
                <small className={darkMode ? 'text-white-50 mt-2' : 'text-muted mt-2'}>
                  Loading more articles...
                </small>
              </div>
            )}

            {!loadingMore && page >= totalPages && (
              <p className={`mb-0 ${darkMode ? 'text-white-50' : 'text-muted'}`}>
                You&apos;ve reached the end of {category}.
              </p>
            )}
          </div>
        </>
      )}

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className={`btn rounded-circle shadow d-flex align-items-center justify-content-center ${
            darkMode ? 'btn-light text-dark' : 'btn-dark text-light'
          }`}
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            width: '48px',
            height: '48px',
            fontSize: '1.25rem',
            zIndex: 1030,
          }}
        >
          &uarr;
        </button>
      )}
    </div>
  );
}