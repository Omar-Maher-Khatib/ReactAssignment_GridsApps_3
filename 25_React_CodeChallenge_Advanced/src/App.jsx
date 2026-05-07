import { useEffect, useState } from 'react'
import { challenges } from './challenges'
import './App.css'

const routerPages = {
  home: {
    title: 'Home',
    body: 'Home route is active. The page changed with pushState, not a full reload.',
  },
  about: {
    title: 'About',
    body: 'About route is active. Back and forward buttons are handled with popstate.',
  },
  docs: {
    title: 'Docs',
    body: 'Docs route is active. The view updates from the current path.',
  },
}

const routerPaths = {
  home: '/',
  about: '/about',
  docs: '/docs',
}

function getRouterPageFromPath(pathname) {
  if (pathname === '/about') {
    return 'about'
  }

  if (pathname === '/docs') {
    return 'docs'
  }

  return 'home'
}

function MiniRouterDemo() {
  const [page, setPage] = useState(() => getRouterPageFromPath(window.location.pathname))

  useEffect(() => {
    const handlePopState = () => {
      setPage(getRouterPageFromPath(window.location.pathname))
    }

    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (nextPage) => {
    const nextPath = routerPaths[nextPage]

    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }

    setPage(nextPage)
  }

  const currentPage = routerPages[page]

  return (
    <section className="router-demo" aria-label="Mini router demo">
      <div className="router-shell">
        <nav className="router-nav" aria-label="Demo routes">
          <button
            type="button"
            className={page === 'home' ? 'router-link active' : 'router-link'}
            onClick={() => navigate('home')}
          >
            Home
          </button>
          <button
            type="button"
            className={page === 'about' ? 'router-link active' : 'router-link'}
            onClick={() => navigate('about')}
          >
            About
          </button>
          <button
            type="button"
            className={page === 'docs' ? 'router-link active' : 'router-link'}
            onClick={() => navigate('docs')}
          >
            Docs
          </button>
        </nav>

        <div className="router-view">
          <span className="router-path">Current path: {window.location.pathname}</span>
          <h3>{currentPage.title}</h3>
          <p>{currentPage.body}</p>
        </div>
      </div>
      <div className="router-actions">
        <button type="button" onClick={() => window.history.back()}>
          Back
        </button>
        <button type="button" onClick={() => window.history.forward()}>
          Forward
        </button>
      </div>
    </section>
  )
}

function OutputBadge({ label, value }) {
  return (
    <div className="output-badge">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function TaskOutput({ taskId }) {
  switch (taskId) {
    case 1:
      return <MiniRouterDemo />
    case 2:
      return (
        <div className="output-card">
          <div className="output-list">
            {Array.from({ length: 12 }, (_, index) => index + 1).map((item) => (
              <div key={item} className="output-row">
                <span>Visible row {item}</span>
                <span>Rendered</span>
              </div>
            ))}
          </div>
          <p className="output-note">10,000 total items, 12 rendered on screen.</p>
        </div>
      )
    case 3:
      return (
        <div className="output-card form-output">
          <OutputBadge label="Name" value="Mina" />
          <OutputBadge label="Email" value="mina@example.com" />
          <OutputBadge label="Touched" value="Name, Email" />
          <OutputBadge label="Validation" value="No errors" />
        </div>
      )
    case 4:
      return (
        <div className="state-machine-output">
          <span className="state-pill idle">Idle</span>
          <span className="state-pill loading">Loading</span>
          <span className="state-pill success">Success</span>
          <span className="state-pill error">Error</span>
        </div>
      )
    case 5:
      return <div className="output-card"><strong>Debounced value:</strong> react challenge</div>
    case 6:
      return <div className="output-card"><strong>Listener output:</strong> Window resize captured, latest handler used.</div>
    case 7:
      return <div className="output-card counter-output"><span>Count</span><strong>12</strong></div>
    case 8:
      return <div className="output-card"><strong>Cache state:</strong> ready</div>
    case 9:
      return <div className="output-card"><strong>Comment feed:</strong> 1 new comment added, confirmed</div>
    case 10:
      return <div className="output-card"><strong>Toasts:</strong> Saved successfully, Draft restored</div>
    case 11:
      return <div className="output-card"><strong>Undo stack:</strong> 3 steps back, 1 step forward</div>
    case 12:
      return <div className="output-card"><strong>Board:</strong> Card moved to Done</div>
    case 13:
      return <div className="output-card"><strong>Lazy chunk:</strong> Dashboard loaded with fallback hidden</div>
    case 14:
      return <div className="output-card"><strong>Error state:</strong> fallback visible, reset available</div>
    case 15:
      return (
        <div className="output-card mouse-output">
          <OutputBadge label="X" value="184" />
          <OutputBadge label="Y" value="92" />
        </div>
      )
    case 16:
      return <div className="output-card"><strong>Dropdown:</strong> Option 2 highlighted, keyboard ready</div>
    case 17:
      return <div className="output-card"><strong>Modal:</strong> Focus trapped, Escape closes, trigger restored</div>
    case 18:
      return <div className="output-card"><strong>Viewport:</strong> Element is in view</div>
    case 19:
      return <div className="output-card"><strong>Infinite scroll:</strong> Page 4 loaded, more available</div>
    case 20:
      return <div className="output-card"><strong>Store:</strong> Dispatch complete, logger recorded action</div>
    case 21:
      return <div className="output-card"><strong>Profiler:</strong> Renders reduced, charts memoized</div>
    case 22:
      return <div className="output-card"><strong>Query cache:</strong> Fresh data returned from cache</div>
    case 23:
      return <div className="output-card"><strong>Chat status:</strong> Connected, 3 new messages</div>
    case 24:
      return <div className="output-card"><strong>Feature flag:</strong> Enabled for Pro plan</div>
    case 25:
      return <div className="output-card"><strong>Performance:</strong> Lag reduced, scroll smooth</div>
    default:
      return null
  }
}

function App() {
  const [activeId, setActiveId] = useState(challenges[0].id)

  const activeChallenge = challenges.find(
    (challenge) => challenge.id === activeId,
  )

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Advanced React Code Challenges</p>
          <h1>25 tasks, one button each, with questions and solutions.</h1>
          <p className="hero-copy">
            Click any task to reveal the prompt and a practical solution idea.
            The interface is intentionally simple, fast, and easy to scan.
          </p>
        </div>
        <div className="hero-badge" aria-label="Task count">
          <span>{challenges.length}</span>
          <small>Challenges</small>
        </div>
      </section>

      <section className="workspace">
        <aside className="challenge-list" aria-label="Challenge buttons">
          {challenges.map((challenge) => (
            <button
              key={challenge.id}
              type="button"
              className={
                challenge.id === activeId
                  ? 'challenge-button active'
                  : 'challenge-button'
              }
              onClick={() => setActiveId(challenge.id)}
              aria-pressed={challenge.id === activeId}
            >
              <span className="challenge-number">{challenge.id}</span>
              <span className="challenge-title">{challenge.title}</span>
            </button>
          ))}
        </aside>

        <article className="detail-panel">
          <div className="detail-header">
            <span className="detail-pill">Task {activeChallenge.id}</span>
            <span className="detail-total">
              {activeChallenge.id} of {challenges.length}
            </span>
          </div>

          <h2>{activeChallenge.title}</h2>

          <div className="detail-block">
            <h3>Question</h3>
            <p>{activeChallenge.question}</p>
          </div>

          <div className="detail-block">
            <h3>Result</h3>
            <TaskOutput taskId={activeChallenge.id} />
          </div>
        </article>
      </section>
    </main>
  )
}

export default App
