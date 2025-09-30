import React, { useState } from 'react'
import { schedulePost, postNow } from '../api'

function formatISOLocal(dt) {
  const d = new Date(dt || Date.now());
  // return for input[type=datetime-local]
  const tzoffset = d.getTimezoneOffset() * 60000;
  const localISOTime = new Date(d - tzoffset).toISOString().slice(0,16);
  return localISOTime;
}

export default function ScheduledList({ posts, onUpdated }) {
  const drafts = posts.filter(p => p.status === 'draft' || p.status === 'scheduled');

  async function handleSchedule(id, at) {
    if(!at) return alert('choose time');
    await schedulePost(id, new Date(at).toISOString());
    onUpdated?.();
  }
  async function handlePostNow(id) {
    await postNow(id);
    onUpdated?.();
  }

  return (
    <section className="card">
      <h2>Drafts & Scheduled</h2>
      {drafts.length === 0 && <div>No drafts or scheduled posts</div>}
      {drafts.map(p => (
        <div key={p.id} className="post">
          <div><strong>{p.title}</strong> <span className="meta small">({p.status})</span></div>
          <p>{p.text}</p>
          <div className="controls">
            <input type="datetime-local" defaultValue={formatISOLocal(p.scheduledAt)} id={`dt-${p.id}`} />
            <button onClick={()=>{
              const at = document.getElementById(`dt-${p.id}`).value;
              handleSchedule(p.id, at);
            }}>Schedule</button>
            <button onClick={()=>handlePostNow(p.id)}>Post Now</button>
          </div>
        </div>
      ))}
    </section>
  )
}
