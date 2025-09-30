import React, { useEffect, useState } from 'react'
import Composer from './components/Composer'
import ScheduledList from './components/ScheduledList'
import PostsList from './components/PostsList'
import Navbar from './components/Navbar'
import { listPosts } from './api'

export default function App() {
  const [posts, setPosts] = useState([]);
  async function refresh() {
    const res = await listPosts();
    setPosts(res);
  }
  useEffect(() => { refresh(); }, []);
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Composer onCreated={refresh} />
        <div className="grid">
          <ScheduledList posts={posts} onUpdated={refresh} />
          <PostsList posts={posts} onUpdated={refresh} />
        </div>
      </main>
    </div>
  )
}
