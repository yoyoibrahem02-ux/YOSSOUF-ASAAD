const URL = "https://jsonplaceholder.typicode.com/posts";

export async function fetchPosts(signal) {
  const res = await fetch(URL, { signal });
  if (!res.ok) {
    throw new Error(`Failed to fetch posts (${res.status})`);
  }
  return await res.json();
}