import { useEffect, useState } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import './App.css'

function App() {
  const [online, setOnline] = useState(navigator.onLine)

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log('[PWA] Service Worker registriert', r)
    },
    onRegisterError(error) {
      console.error('[PWA] Fehler:', error)
    },
  })

  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    return () => {
      window.removeEventListener('online', on)
      window.removeEventListener('offline', off)
    }
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <span className="logo-icon">🏗️</span>
          <h1>Polier Assistent</h1>
          <span className={`status-dot ${online ? 'online' : 'offline'}`} title={online ? 'Online' : 'Offline'} />
        </div>
      </header>

      <main className="app-main">
        <div className="welcome-card">
          <h2>Willkommen</h2>
          <p>Der digitale Assistent für Poliere auf der Baustelle.</p>
          <p className="hint">Dein Code kommt hier rein. Gib mir deine Komponenten!</p>
        </div>
      </main>

      {needRefresh && (
        <div className="update-banner">
          <span>Neue Version verfügbar!</span>
          <button onClick={() => updateServiceWorker(true)}>Aktualisieren</button>
          <button className="close" onClick={() => setNeedRefresh(false)}>✕</button>
        </div>
      )}
    </div>
  )
}

export default App
