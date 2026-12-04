import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Spinner from './Spinner';

const API_BASE_URL = 'http://localhost/drupal/api/v1/news';

export default function NewsDetail({ darkMode, setProgress }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const textColor = darkMode ? '#f8f9fa' : '#212529';
  const mutedColor = darkMode ? '#adb5bd' : '#6c757d';

  useEffect(() => {
    const controller = new AbortController();

    async function fetchArticle() {
      setProgress?.(20);
      setLoading(true);
      setError(null);
      setArticle(null);

      try {
        const minDelay = new Promise((resolve) => setTimeout(resolve, 350));
        const [response] = await Promise.all([
          fetch(`${API_BASE_URL}/${id}`, { signal: controller.signal }),
          minDelay,
        ]);

        setProgress?.(70);

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Article not found.'
              : `HTTP error! Status: ${response.status}`
          );
        }

        const data = await response.json();
        if (data.status !== 'ok') {
          throw new Error(data.message || 'Failed to load article.');
        }

        setArticle(data.article);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setProgress?.(100);
          setLoading(false);
        }
      }
    }

    fetchArticle();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => controller.abort();
  }, [id, setProgress]);

  if (loading) {
    return (
      <div className="container my-4">
        <Spinner />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="container my-5 text-center" style={{ color: textColor }}>
        <div className="alert alert-danger">{error || 'Article not found.'}</div>
        <button
          type="button"
          className="btn btn-primary mt-3"
          onClick={() => navigate(-1)}
        >
          &larr; Go Back
        </button>
      </div>
    );
  }

  return (
    <div
      data-bs-theme={darkMode ? 'dark' : 'light'}
      className="container my-4 news-page-enter"
      style={{ maxWidth: '850px', color: textColor }}
    >
      <button
        type="button"
        className={`btn btn-sm mb-3 ${
          darkMode ? 'btn-outline-light' : 'btn-outline-secondary'
        }`}
        onClick={() => navigate(-1)}
      >
        &larr; Back to News
      </button>

      <div className="mb-2">
        <span className="badge bg-primary">{article.category}</span>
      </div>

      <h1 className="mb-3" style={{ color: textColor }}>
        {article.title}
      </h1>

      <p style={{ color: mutedColor }}>
        By <strong style={{ color: textColor }}>{article.author}</strong> &bull;{' '}
        {new Date(article.publishedAt).toLocaleString(undefined, {
          dateStyle: 'medium',
          timeStyle: 'short',
        })}
      </p>

      {article.imageUrl && (
        <img
          src={article.imageUrl}
          alt={article.title}
          className="img-fluid rounded mb-4 w-100"
          style={{ maxHeight: '450px', objectFit: 'cover' }}
        />
      )}

      <div
        className="fs-5 lh-lg mb-4"
        style={{ whiteSpace: 'pre-line', color: textColor }}
      >
        {article.body}
      </div>

      {article.newsUrl && article.newsUrl !== '#' && (
        <a
          href={article.newsUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          Read Original Source &rarr;
        </a>
      )}
    </div>
  );
}