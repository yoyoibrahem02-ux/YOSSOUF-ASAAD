import { request } from './client.js';

export function getAuthors(signal) {
  return request('/api/authors', { signal });
}

export function createAuthor(authorData) {
  return request('/api/authors', {
    method: 'POST',
    body: JSON.stringify(authorData),
  });
}

export function deleteAuthor(id) {
  return request(`/api/authors/${id}`, {
    method: 'DELETE',
  });
}