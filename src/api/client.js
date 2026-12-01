const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function request(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const totalCountHeader = res.headers.get('X-Total-Count');
  const totalCount = totalCountHeader !== null ? Number(totalCountHeader) : null;

  if (res.status === 204) {
    return { data: null, totalCount };
  }

  let payload = null;
  const text = await res.text();
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { error: text };
    }
  }

  if (!res.ok) {
    const err = new Error(payload?.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.details = Array.isArray(payload?.details) ? payload.details : [];
    throw err;
  }

  return { data: payload, totalCount };
}