import { request } from './client.js';

export function getBooks(params = {}, signal) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, String(value));
    }
  }
  const query = search.toString();
  return request(`/api/books${query ? `?${query}` : ''}`, { signal });
}

export function createBook(bookData) {
  return request('/api/books', {
    method: 'POST',
    body: JSON.stringify(bookData),
  });
}

export function updateBook(id, bookData) {
  return request(`/api/books/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(bookData),
  });
}

export function replaceBook(id, bookData) {
  return request(`/api/books/${id}`, {
    method: 'PUT',
    body: JSON.stringify(bookData),
  });
}

export function deleteBook(id) {
  return request(`/api/books/${id}`, {
    method: 'DELETE',
  });
}

export function getStats(signal) {
  return request('/api/stats', { signal });
}