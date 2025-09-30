import React from 'react'

export default function PostsList({ posts }) {
  const posted = posts.filter(p => p.status === 'posted');
  return (
    <section className="card">
      <h2>Posted</h2>
      {posted.length === 0 && <div>No posted items yet</div>}
      {posted.map(p => (
        <div key={p.id} className="post">
          <div><strong>{p.title}</strong> <span className="meta small">({new Date(p.postedAt).toLocaleString()})</span></div>
          <p>{p.text}</p>
          {p.externalUrl && <a href={p.externalUrl} target="_blank" rel="noreferrer">View on platform</a>}
        </div>
      ))}
    </section>
  )
}
