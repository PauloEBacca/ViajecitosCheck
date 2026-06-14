import { TravelImage } from '../components/ui/TravelImage'
import { unsplashPhoto } from '../lib/travelImages'
import { mockInspArticles, mockInspHero } from '../data/mock'

export function InspiracionPage() {
  return (
    <main className="page-main">
      <h1 className="vc-page-title">Inspiración</h1>
      <p className="vc-page-lead">Guías editoriales para soñar (y planificar) mejor.</p>

      <div className="insp-hero">
        <TravelImage src={unsplashPhoto(mockInspHero.imageId)} seed={mockInspHero.seed} alt="" />
        <div className="insp-hero-panel">
          <span className="vc-chip">
            DESTACADO · {mockInspHero.category}
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(22px, 2.6vw, 30px)', margin: '0 0 12px', lineHeight: 1.2 }}>
            {mockInspHero.title}
          </h2>
          <p className="u-text-muted" style={{ fontSize: 15, lineHeight: 1.6, margin: '0 0 18px', maxWidth: '46ch' }}>
            {mockInspHero.excerpt}
          </p>
          <span className="u-text-muted" style={{ fontSize: 13, fontWeight: 600 }}>
            {mockInspHero.read} de lectura
          </span>
        </div>
      </div>

      <div className="insp-grid">
        {mockInspArticles.map(([title, cat, read, imageId], idx) => (
          <article key={title} className="insp-card">
            <div className="insp-card-thumb">
              <TravelImage src={unsplashPhoto(imageId)} seed={`art${idx}`} alt={title} />
              <span className="insp-card-cat">{cat}</span>
            </div>
            <div className="insp-card-body">
              <h3 className="insp-card-title">{title}</h3>
              <span className="insp-card-read">{read}</span>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
