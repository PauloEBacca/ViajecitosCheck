import { useState } from 'react'
import { TravelImage } from '../components/ui/TravelImage'
import { unsplashPhoto } from '../lib/travelImages'
import { mockBlogPosts, type BlogPost } from '../data/mock'

export function BlogPage() {
  const [reflAntes, setReflAntes] = useState('')
  const [reflDespues, setReflDespues] = useState('')
  const [posts, setPosts] = useState<BlogPost[]>(() => structuredClone(mockBlogPosts))

  function saveReflection() {
    const a = reflAntes.trim()
    const d = reflDespues.trim()
    if (!a && !d) return
    const entry: BlogPost = {
      id: `rf${Date.now()}`,
      author: 'Laura',
      date: 'hoy',
      title: a ? a.slice(0, 48) : 'Reflexión del viaje',
      excerpt: d || a,
      imageId: '1528164344705-47542687000d',
      seed: `journal${Date.now()}`,
    }
    setPosts((prev) => [entry, ...prev])
    setReflAntes('')
    setReflDespues('')
  }

  return (
    <main className="page-main">
      <h1 className="vc-page-title">Nuestro diario</h1>
      <p className="vc-page-lead">Reflexiones de Laura y Mateo antes (y después) del gran viaje.</p>

      <div className="blog-reflection">
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 19, margin: '0 0 16px' }}>
          Reflexión antes / después
        </h2>
        <div className="blog-reflection-grid">
          <div>
            <label className="blog-label-before" htmlFor="refl-antes">
              ANTES — ¿Qué esperáis del viaje?
            </label>
            <textarea
              id="refl-antes"
              className="vc-textarea"
              value={reflAntes}
              onChange={(e) => setReflAntes(e.target.value)}
              placeholder="Escribe aquí tus expectativas..."
            />
          </div>
          <div>
            <label className="blog-label-after" htmlFor="refl-despues">
              DESPUÉS — ¿Qué os llevasteis?
            </label>
            <textarea
              id="refl-despues"
              className="vc-textarea"
              value={reflDespues}
              onChange={(e) => setReflDespues(e.target.value)}
              placeholder="(Para rellenar al volver de Kioto)"
            />
          </div>
        </div>
        <button type="button" className="vc-btn-primary vc-btn-primary--sm" onClick={saveReflection} style={{ marginTop: 14 }}>
          Guardar reflexión
        </button>
      </div>

      <div className="blog-post-grid">
        {posts.map((p) => (
          <article key={p.id} className="blog-post-card">
            <div className="blog-post-thumb">
              <TravelImage src={unsplashPhoto(p.imageId)} seed={p.seed} alt={p.title} />
            </div>
            <div className="blog-post-body">
              <span className="blog-post-meta">
                {p.author} · {p.date}
              </span>
              <h3 className="blog-post-title">{p.title}</h3>
              <p className="blog-post-excerpt">{p.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
