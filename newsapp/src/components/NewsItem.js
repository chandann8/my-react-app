import React from 'react';
import { Link } from 'react-router-dom';

export default function NewsItem({
  id,
  title,
  description,
  imageUrl,
  author,
  publishedAt,
  darkMode,
}) {
  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : '';

  return (
    <div
      className={`card h-100 shadow-sm ${
        darkMode ? 'bg-dark text-light border-secondary' : ''
      }`}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          className="card-img-top"
          alt={title}
          style={{ height: '200px', objectFit: 'cover' }}
        />
      )}

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>
        <p className="card-text flex-grow-1">
          {description.length > 120
            ? `${description.slice(0, 120)}...`
            : description}
        </p>

        {/* Author & Publishing Time */}
        <p className="card-text mb-3">
          <small className={darkMode ? 'text-light-emphasis' : 'text-muted'}>
            By <strong>{author || 'Editorial'}</strong>
            {formattedDate ? ` • ${formattedDate}` : ''}
          </small>
        </p>

        <Link
          to={`/news/${id}`}
          className="btn btn-sm btn-primary mt-auto align-self-start"
        >
          Read More
        </Link>
      </div>
    </div>
  );
}