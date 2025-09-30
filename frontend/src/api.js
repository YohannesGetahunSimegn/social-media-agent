const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export async function generatePost(payload) {
  const res = await fetch(`${BASE}/api/posts/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function listPosts() {
  const res = await fetch(`${BASE}/api/posts`);
  return res.json();
}

export async function schedulePost(id, scheduledAt) {
  const res = await fetch(`${BASE}/api/posts/${id}/schedule`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scheduledAt })
  });
  return res.json();
}

export async function postNow(id) {
  const res = await fetch(`${BASE}/api/posts/${id}/post`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });
  return res.json();
}
