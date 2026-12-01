import { useCallback, useEffect, useState } from 'react';
import { getAuthors } from './api/authors.js';
import { getBooks, getStats } from './api/books.js';
import StatsBar from './components/StatsBar';
import AuthorsSection from './components/AuthorsSection.jsx';
import BooksSection from './components/BooksSection.jsx';
import './App.css';

const PAGE_SIZE = 5;

const INITIAL_FILTERS = {
  q: '',
  genre: '',
  read: '',
  author: '',
  sort: '',
  page: 1,
};

export default function App() {
  const [books, setBooks] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [authors, setAuthors] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = useCallback(async (activeFilters, signal) => {
    setLoading(true);
    setError('');
    try {
      const query = {
        ...activeFilters,
        limit: PAGE_SIZE,
      };

      const [booksResult, authorsResult, statsResult] = await Promise.all([
        getBooks(query, signal),
        getAuthors(signal),
        getStats(signal),
      ]);

      const nextBooks = Array.isArray(booksResult)
        ? booksResult
        : Array.isArray(booksResult?.data)
          ? booksResult.data
          : [];

      const countFromHeader = Number(booksResult?.totalCount);
      const nextTotal = Number.isFinite(countFromHeader)
        ? countFromHeader
        : nextBooks.length;

      if (nextBooks.length === 0 && activeFilters.page > 1 && nextTotal > 0) {
        setFilters((prev) => ({ ...prev, page: Math.max(1, prev.page - 1) }));
        return;
      }

      setBooks(nextBooks);
      setTotalCount(nextTotal);
      setAuthors(Array.isArray(authorsResult) ? authorsResult : authorsResult?.data || []);
      setStats(statsResult?.data ?? statsResult ?? null);
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setError(err?.message || 'Error loading data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchData(filters, controller.signal);
    return () => controller.abort();
  }, [filters, fetchData]);

  const handleFiltersChange = useCallback((nextPartial) => {
    setFilters((prev) => {
      const updated =
        typeof nextPartial === 'function'
          ? nextPartial(prev)
          : { ...prev, ...nextPartial };
      const onlyPageChanged =
        Object.keys(updated).every((k) => k === 'page' || updated[k] === prev[k]);
      return {
        ...updated,
        page: onlyPageChanged ? updated.page : 1,
      };
    });
  }, []);

  const handleChanged = useCallback(async () => {
    await fetchData(filters);
  }, [fetchData, filters]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Reading List</h1>
      </header>

      {error && (
        <div role="alert" className="error-banner">
          {error}
        </div>
      )}

      <StatsBar stats={stats} totalCount={totalCount} loading={loading} />

      <main className="app-content">
        <AuthorsSection authors={authors} onChanged={handleChanged} />

        <BooksSection
          books={books}
          authors={authors}
          filters={filters}
          onFiltersChange={handleFiltersChange}
          totalCount={totalCount}
          pageSize={PAGE_SIZE}
          loading={loading}
          onChanged={handleChanged}
        />
      </main>
    </div>
  );
}
