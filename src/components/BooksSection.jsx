import { useState } from 'react';
import { createBook, deleteBook, updateBook } from '../api/books.js';

export default function BooksSection({
  books,
  authors,
  filters,
  onFiltersChange,
  totalCount,
  onChanged,
}) {
  const [title, setTitle] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [rating, setRating] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [details, setDetails] = useState([]);

  async function handleCreateBook(e) {
    e.preventDefault();
    setError('');
    setDetails([]);

    if (!title.trim()) {
      setError('Book title is required');
      return;
    }

    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title: title.trim(),
      ...(authorId ? { author: authorId } : {}),
      ...(rating !== '' ? { rating: Number(rating) } : {}),
      ...(tags.length > 0 ? { tags } : {}),
    };

    setSubmitting(true);
    try {
      await createBook(payload);
      setTitle('');
      setAuthorId('');
      setRating('');
      setTagsText('');
      await onChanged();
    } catch (err) {
      setError(err.message || 'Failed to create book');
      setDetails(err.details || []);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRatingStep(book, delta) {
    const id = book._id || book.id;
    const current = Number(book.rating ?? 0);
    const next = Math.max(0, Math.min(5, Number((current + delta).toFixed(1))));
    setError('');
    try {
      await updateBook(id, { rating: next });
      await onChanged();
    } catch (err) {
      setError(err.message || 'Failed to update rating');
    }
  }

  async function handleDeleteBook(id) {
    setError('');
    try {
      await deleteBook(id);
      await onChanged();
    } catch (err) {
      setError(err.message || 'Failed to delete book');
    }
  }

  return (
    <section className="card">
      <div className="section-header">
        <h2>Books</h2>
        {totalCount != null && <span className="badge">إجمالي: {totalCount}</span>}
      </div>

      <div className="filters-row">
        <input
          type="text"
          placeholder="Search title or tags..."
          value={filters.q || ''}
          onChange={(e) => onFiltersChange({ ...filters, q: e.target.value })}
        />
        <select
          value={filters.author || ''}
          onChange={(e) => onFiltersChange({ ...filters, author: e.target.value })}
        >
          <option value="">All المؤلفين</option>
          {authors.map((a) => {
            const aid = a._id || a.id;
            return (
              <option key={aid} value={aid}>
                {a.name}
              </option>
            );
          })}
        </select>
        <input
          type="number"
          step="0.1"
          min="0"
          max="5"
          placeholder="Min rating"
          value={filters.minRating || ''}
          onChange={(e) => onFiltersChange({ ...filters, minRating: e.target.value })}
        />
      </div>

      <form onSubmit={handleCreateBook} className="stack-form">
        <div className="inline-form">
          <input
            type="text"
            placeholder="Book title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={submitting}
          />
          <select
            value={authorId}
            onChange={(e) => setAuthorId(e.target.value)}
            disabled={submitting}
          >
            <option value="">Select author (optional)</option>
            {authors.map((a) => {
              const aid = a._id || a.id;
              return (
                <option key={aid} value={aid}>
                  {a.name}
                </option>
              );
            })}
          </select>
          <input
            type="number"
            step="0.1"
            min="0"
            max="5"
            placeholder="Rating (0 - 5)"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            disabled={submitting}
          />
          <input
            type="text"
            placeholder="Tags (comma separated)"
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            disabled={submitting}
          />
          <button type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Add Book'}
          </button>
        </div>
      </form>

      {error && <p className="error-text">{error}</p>}
      {details.length > 0 && (
        <ul className="error-list">
          {details.map((d, idx) => (
            <li key={idx}>{typeof d === 'string' ? d : d.message || JSON.stringify(d)}</li>
          ))}
        </ul>
      )}

      <div className="books-grid">
        {books.map((book) => {
          const id = book._id || book.id;
          const authorName =
            typeof book.author === 'object' && book.author !== null
              ? book.author.name
              : authors.find((a) => (a._id || a.id) === book.author)?.name;

          return (
            <article key={id} className="book-item">
              <div>
                <h3>{book.title}</h3>
                {authorName && <p className="muted">Author: {authorName}</p>}
                {book.rating != null && <p>Rating: ⭐ {book.rating}</p>}
                {Array.isArray(book.tags) && book.tags.length > 0 && (
                  <div className="tags-row">
                    {book.tags.map((tag, i) => (
                      <span key={i} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="actions-row">
                <button type="button" onClick={() => handleRatingStep(book, 0.5)}>
                  +0.5 Rating
                </button>
                <button type="button" onClick={() => handleDeleteBook(id)}>
                  Delete
                </button>
              </div>
            </article>
          );
        })}
        {books.length === 0 && <p className="muted">No books match current filters.</p>}
      </div>
    </section>
  );
}