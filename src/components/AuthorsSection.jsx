import { useState } from 'react';
import { createAuthor, deleteAuthor } from '../api/authors.js';

export default function AuthorsSection({ authors, onChanged }) {
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleAddAuthor(e) {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Author name is required');
      return;
    }

    setSubmitting(true);
    try {
      await createAuthor({
        name: name.trim(),
        country: country.trim() || undefined,
      });
      setName('');
      setCountry('');
      await onChanged();
    } catch (err) {
      setError(err.message || 'Failed to add author');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    setError('');
    try {
      await deleteAuthor(id);
      await onChanged();
    } catch (err) {
      setError(err.message || 'Failed to delete author');
    }
  }

  return (
    <section className="card">
      <h2>المؤلفون</h2>

      <form onSubmit={handleAddAuthor} className="inline-form">
        <input
          type="text"
          placeholder="Author name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={submitting}
        />
        <input
          type="text"
          placeholder="Country (optional)"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          disabled={submitting}
        />
        <button type="submit" disabled={submitting}>
          {submitting ? 'Adding...' : 'Add Author'}
        </button>
      </form>

      {error && <p className="error-text">{error}</p>}

      <ul className="list">
        {authors.map((author) => {
          const id = author._id || author.id;
          return (
            <li key={id} className="list-item">
              <div>
                <strong>{author.name}</strong>
                {author.country && <span className="muted"> — {author.country}</span>}
              </div>
              <button type="button" onClick={() => handleDelete(id)}>
                Delete
              </button>
            </li>
          );
        })}
        {authors.length === 0 && <li className="muted">No authors yet.</li>}
      </ul>
    </section>
  );
}