import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addPost, fetchPosts, postsSelectors, togglePublish } from './features/posts/postsSlice'
import { fetchPlatforms, platformsSelectors, togglePlatformActive } from './features/platforms/platformsSlice'
import './App.css'

function App() {
  const dispatch = useDispatch()
  const posts = useSelector(postsSelectors.selectAll)
  const platforms = useSelector(platformsSelectors.selectAll)
  const postsStatus = useSelector((state) => state.posts.status)
  const platformsStatus = useSelector((state) => state.platforms.status)
  const [draft, setDraft] = useState('')

  useEffect(() => {
    dispatch(fetchPosts())
    dispatch(fetchPlatforms())
  }, [dispatch])

  const handleAddPost = (event) => {
    event.preventDefault()
    if (!draft.trim()) return

    dispatch(
      addPost({
        content: draft.trim(),
        platformIds: platforms.filter((platform) => platform.active).map((platform) => platform.id),
      }),
    )
    setDraft('')
  }

  return (
    <main className="app-shell">
      <header className="hero-card">
        <div>
          <p className="eyebrow">Redux Toolkit demo</p>
          <h1>Social media scheduler</h1>
          <p className="subtitle">
            Centralized state keeps posts, platform status, and publishing actions in sync.
          </p>
        </div>
        <div className="stats-card">
          <div>
            <strong>{posts.length}</strong>
            <span>Posts</span>
          </div>
          <div>
            <strong>{platforms.filter((platform) => platform.active).length}</strong>
            <span>Active platforms</span>
          </div>
        </div>
      </header>

      <section className="panel-grid">
        <section className="panel">
          <h2>Create a post</h2>
          <form onSubmit={handleAddPost} className="post-form">
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Draft a new social post..."
              rows="4"
            />
            <button type="submit">Save to schedule</button>
          </form>
        </section>

        <section className="panel">
          <h2>Platforms</h2>
          <div className="platform-list">
            {platforms.map((platform) => (
              <label key={platform.id} className="platform-item">
                <input
                  type="checkbox"
                  checked={platform.active}
                  onChange={() => dispatch(togglePlatformActive(platform.id))}
                />
                <span className="dot" style={{ backgroundColor: platform.color }} />
                <span>{platform.name}</span>
              </label>
            ))}
          </div>
        </section>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>Scheduled posts</h2>
          <p>{postsStatus === 'loading' || platformsStatus === 'loading' ? 'Loading mock data...' : 'Loaded from Redux state'}</p>
        </div>
        <div className="post-list">
          {posts.map((post) => (
            <article key={post.id} className="post-card">
              <div>
                <p>{post.content}</p>
                <small>{post.platformIds.length} platform(s) linked</small>
              </div>
              <button type="button" onClick={() => dispatch(togglePublish(post.id))}>
                {post.published ? 'Unpublish' : 'Publish'}
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
