import { Link } from 'react-router-dom'
import { TravelImage } from '../components/ui/TravelImage'
import { KYOTO_HERO, unsplashPhoto } from '../lib/travelImages'
import { mockDreamDestinations, mockHomeRituals, mockHomeStats, mockTripSummary } from '../data/mock'

export function HomePage() {
  const preview = mockDreamDestinations.slice(0, 3)

  return (
    <main className="page-main">
      <div className="home-hero-grid">
        <div className="home-hero-copy">
          <span className="vc-chip">Viaje activo · {mockTripSummary.daysUntil} días</span>
          <h1 className="home-hero-title">
            Vuestro sueño de
            <br />
            <span className="home-hero-gradient">Kioto</span> está en marcha
          </h1>
          <p className="vc-page-lead" style={{ marginBottom: 0 }}>
            Laura y Mateo, 15–28 de agosto de 2026 · 14 días. Convierte cada tarea en un paso más cerca de
            los templos de Fushimi Inari.
          </p>
          <div className="home-cta-row">
            <Link className="vc-btn-primary" to="/agenda">
              Ver mi agenda
            </Link>
            <Link className="vc-btn-secondary" to="/mapa-suenos">
              Mapa de sueños
            </Link>
          </div>
        </div>
        <div className="home-hero-photo">
          <TravelImage src={KYOTO_HERO} seed="kyoto" alt="Kioto" />
          <div className="home-hero-photo-shade" />
          <div className="home-hero-photo-caption">
            <div className="home-hero-photo-label">DESTINO PRINCIPAL</div>
            <div className="home-hero-photo-title">Kioto, Japón</div>
            <div className="home-hero-photo-pill">{mockTripSummary.prepPct}% de los preparativos listos</div>
          </div>
        </div>
      </div>

      <div className="vc-stat-grid" style={{ marginBottom: 26 }}>
        {[...mockHomeStats, { value: String(mockDreamDestinations.length), label: 'Destinos soñados', color: '#3b82f6' }].map(
          (s) => (
            <div key={s.label} className="vc-stat-card">
              <div className="vc-stat-value" style={{ color: s.color }}>
                {s.value}
              </div>
              <div className="vc-stat-label">{s.label}</div>
            </div>
          ),
        )}
      </div>

      <h2 className="vc-section-title">Vuestros rituales de la semana</h2>
      <div className="home-ritual-grid">
        {mockHomeRituals.map((r) => (
          <div key={r.title} className="home-ritual-card">
            <div className="home-ritual-icon" style={{ background: r.bg }}>
              {r.mark}
            </div>
            <div className="home-ritual-title">{r.title}</div>
            <div className="home-ritual-desc">{r.desc}</div>
          </div>
        ))}
      </div>

      <div className="vc-section-head">
        <h2 className="vc-section-title" style={{ margin: 0 }}>
          Destinos soñados
        </h2>
        <Link className="vc-text-link" to="/mapa-suenos">
          Ver todos →
        </Link>
      </div>
      <div className="home-dream-grid">
        {preview.map((d) => (
          <div key={d.id} className="vc-media-card">
            <TravelImage src={unsplashPhoto(d.imageId)} seed={d.seed} alt={d.name} />
            <div className="vc-media-card-overlay" />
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
