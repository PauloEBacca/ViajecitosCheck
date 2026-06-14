import { useState } from 'react'
import { mockQuotes, type Quote } from '../data/mock'

export function FrasesPage() {
  const [frases, setFrases] = useState<Quote[]>(() => structuredClone(mockQuotes))
  const favs = frases.filter((f) => f.fav)

  function toggleFav(id: string) {
    setFrases((prev) => prev.map((f) => (f.id === id ? { ...f, fav: !f.fav } : f)))
  }

  return (
    <main className="page-main">
      <h1 className="vc-page-title">Frases que inspiran</h1>
      <p className="vc-page-lead">Guarda tus favoritas con el corazón. Tienes {favs.length} guardadas.</p>

      <div className="frases-hero">
        <div className="frases-hero-quote-mark" aria-hidden="true">
          "
        </div>
        <p className="frases-hero-text">Planear el viaje ya es estar de viaje.</p>
        <span className="frases-hero-author">— ViajecitosCheck</span>
      </div>

      {favs.length > 0 && (
        <>
          <h2 className="vc-section-title">Tus favoritas</h2>
          <div className="frases-fav-grid" style={{ marginBottom: 28 }}>
            {favs.map((f) => (
              <div key={f.id} className="frases-fav-card">
                <span style={{ fontSize: 18, color: '#f59e0b' }} aria-hidden="true">
                  ★
                </span>
                <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.45 }}>{f.text}</span>
              </div>
            ))}
          </div>
        </>
      )}

      <h2 className="vc-section-title">Todas las frases</h2>
      <div className="frases-all-grid">
        {frases.map((f) => (
          <div key={f.id} className="frases-card">
            <span className="frases-card-text">{f.text}</span>
            <button
              type="button"
              className={`frases-fav-btn${f.fav ? ' is-active' : ''}`}
              onClick={() => toggleFav(f.id)}
              title="Favorito"
            >
              {f.fav ? '★' : '☆'}
            </button>
          </div>
        ))}
      </div>
    </main>
  )
}
