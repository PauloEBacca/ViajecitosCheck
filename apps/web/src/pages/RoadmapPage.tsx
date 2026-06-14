import { useState } from 'react'
import { mockRoadmapFeatures, type RoadmapFeature } from '../data/mock'

type FeatureState = RoadmapFeature & { voted: boolean }

export function RoadmapPage() {
  const [features, setFeatures] = useState<FeatureState[]>(() =>
    mockRoadmapFeatures.map((f) => ({ ...f, voted: false })),
  )

  function voteFeature(id: string) {
    setFeatures((prev) =>
      prev.map((f) =>
        f.id === id
          ? { ...f, voted: !f.voted, votes: f.voted ? f.votes - 1 : f.votes + 1 }
          : f,
      ),
    )
  }

  return (
    <main className="page-main">
      <span className="vc-chip">Para el equipo de desarrollo</span>
      <h1 className="vc-page-title">Próximos features</h1>
      <p className="vc-page-lead" style={{ maxWidth: '60ch' }}>
        Funcionalidades propuestas para las siguientes iteraciones de ViajecitosCheck. Vota las que te interesan
        para ayudarnos a priorizar.
      </p>

      <div className="roadmap-grid">
        {features.map((f) => (
          <div key={f.id} className="roadmap-card">
            <div className="roadmap-card-head">
              <div className="roadmap-icon" style={{ background: f.iconBg }}>
                {f.icon}
              </div>
              <span className="roadmap-status" style={{ background: f.statusBg, color: f.statusColor }}>
                {f.status}
              </span>
            </div>
            <h3 className="roadmap-title">{f.title}</h3>
            <p className="roadmap-desc">{f.desc}</p>
            <div className="roadmap-footer">
              <button
                type="button"
                className={`roadmap-vote-btn${f.voted ? ' is-voted' : ''}`}
                onClick={() => voteFeature(f.id)}
              >
                {f.voted ? '✓ Te interesa' : 'Me interesa'}
              </button>
              <span className="roadmap-votes">{f.votes} votos</span>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
