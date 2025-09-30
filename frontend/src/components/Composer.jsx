import React, { useState } from 'react'
import { generatePost } from '../api'

export default function Composer({ onCreated }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [tone, setTone] = useState('friendly');
  const [loading, setLoading] = useState(false);
  const [last, setLast] = useState(null);

  async function handleGenerate(e){
    e.preventDefault();
    if(!title || !desc) return alert('title & description required');
    setLoading(true);
    try {
      const res = await generatePost({ title, description: desc, tone });
      setLast(res);
      setTitle('');
      setDesc('');
      onCreated?.();
    } catch (err) {
      alert('generate failed');
      console.error(err);
    } finally { setLoading(false); }
  }

  return (
    <section className="card">
      <h2>Compose Product</h2>
      <form onSubmit={handleGenerate} className="form">
        <input placeholder="Product title" value={title} onChange={e=>setTitle(e.target.value)} />
        <textarea placeholder="Product description" value={desc} onChange={e=>setDesc(e.target.value)} />
        <label>
          Tone:
          <select value={tone} onChange={e=>setTone(e.target.value)}>
            <option value="friendly">Friendly</option>
            <option value="professional">Professional</option>
            <option value="fun">Fun</option>
          </select>
        </label>
        <button type="submit" disabled={loading}>{loading ? 'Generating…' : 'Generate Post'}</button>
      </form>

      {last && (
        <div className="preview">
          <h3>Generated Post (saved as draft)</h3>
          <p>{last.text}</p>
          <div className="meta">Hashtags: {last.hashtags?.join(' ')}</div>
          <div className="meta small">ID: {last.id}</div>
        </div>
      )}
    </section>
  )
}
