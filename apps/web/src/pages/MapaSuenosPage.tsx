import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TravelImage } from '../components/ui/TravelImage'
import { KYOTO_HERO, unsplashPhoto } from '../lib/travelImages'
import {
  DREAM_TAG_OPTIONS,
  IMAGE_POOL,
  mockDreamDestinations,
  mockTripSummary,
  type DreamDestination,
} from '../data/mock'

export function MapaSuenosPage() {
  const [destinos, setDestinos] = useState<DreamDestination[]>(() => structuredClone(mockDreamDestinations))
  const [newName, setNewName] = useState('')
  const [newCountry, setNewCountry] = useState('')
  const [newTag, setNewTag] = useState<string>(DREAM_TAG_OPTIONS[0])

  function addDestino() {
    const name = newName.trim()
    if (!name) return
    const imageId = IMAGE_POOL[Math.floor(Math.random() * IMAGE_POOL.length)]
    const seed = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'travel'
    const d: DreamDestination = {
      id: `n${Date.now()}`,
      name,
      country: newCountry.trim() || 'Por descubrir',
      tag: newTag,
      imageId,
      seed,
      fav: false,
    }
    setDestinos((prev) => [d, ...prev])
    setNewName('')
    setNewCountry('')
    setNewTag(DREAM_TAG_OPTIONS[0])
  }

  function toggleFav(id: string) {
    setDestinos((prev) => prev.map((d) => (d.id === id ? { ...d, fav: !d.fav } : d)))
  }

  function removeDestino(id: string) {
    setDestinos((prev) => prev.filter((d) => d.id !== id))
  }

  return (
    <main className="page-main">
      <h1 className="vc-page-title">Mapa de sueños</h1>
      <p className="vc-page-lead">
        Todos los lugares que Laura y Mateo quieren pisar. Añade, prioriza y marca favoritos.
      </p>

      <div className="mapa-spotlight">
        <TravelImage src={KYOTO_HERO} seed="kyoto" alt="Kioto" />
        <div className="mapa-spotlight-panel">
          <span className="vc-chip vc-chip--yellow">SPOTLIGHT</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 30, margin: '0 0 6px' }}>
            Kioto, Japón
          </h2>
          <p className="u-text-muted" style={{ fontSize: 15, lineHeight: 1.6, margin: '0 0 18px', maxWidth: '42ch' }}>
            El viaje activo. 14 días entre templos, jardines zen y callejones de Gion. {mockTripSummary.prepPct}% de
            los preparativos completados.
          </p>
          <div className="mapa-spotlight-stats">
            <div className="mapa-spotlight-stat">
              <strong style={{ color: '#3b82f6' }}>14</strong>
              <span>días</span>
            </div>
            <div className="mapa-spotlight-stat">
              <strong style={{ color: '#8b5cf6' }}>€4.200</strong>
              <span>presupuesto</span>
            </div>
            <div className="mapa-spotlight-stat">
              <strong style={{ color: '#f59e0b' }}>49%</strong>
              <span>listo</span>
            </div>
          </div>
          <Link className="vc-btn-primary vc-btn-primary--sm" to="/agenda" style={{ alignSelf: 'flex-start', marginTop: 20 }}>
            Abrir agenda
          </Link>
        </div>
      </div>

      <div className="mapa-form-card">
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, margin: '0 0 14px' }}>
          Añadir un nuevo sueño
        </h2>
        <div className="vc-form-grid">
          <div className="vc-field">
            <label htmlFor="dream-name">Destino</label>
            <input id="dream-name" className="vc-input" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Ej. Hanói" />
          </div>
          <div className="vc-field">
            <label htmlFor="dream-country">País</label>
            <input id="dream-country" className="vc-input" value={newCountry} onChange={(e) => setNewCountry(e.target.value)} placeholder="Ej. Vietnam" />
          </div>
          <div className="vc-field">
            <label htmlFor="dream-tag">Categoría</label>
            <select id="dream-tag" className="vc-select" value={newTag} onChange={(e) => setNewTag(e.target.value)}>
              {DREAM_TAG_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <button type="button" className="vc-btn-primary vc-btn-primary--sm" onClick={addDestino} style={{ height: 44, borderRadius: 14 }}>
            + Añadir
          </button>
        </div>
      </div>

      <div className="mapa-destino-grid">
        {destinos.map((d) => (
          <div key={d.id} className="mapa-destino-card">
            <TravelImage src={unsplashPhoto(d.imageId)} seed={d.seed} alt={d.name} />
            <div className="mapa-destino-overlay" />
            <span className="mapa-destino-tag">{d.tag}</span>
            <div className="mapa-destino-actions">
              <button type="button" className={`mapa-destino-btn${d.fav ? ' is-fav' : ''}`} onClick={() => toggleFav(d.id)} title="Favorito">
                {d.fav ? '♥' : '♡'}
              </button>
              <button type="button" className="mapa-destino-btn" onClick={() => removeDestino(d.id)} title="Eliminar">
                ×
              </button>
            </div>
            <div className="vc-media-card-body">
              <div className="vc-media-card-title">{d.name}</div>
              <div className="vc-media-card-meta">{d.country}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
