import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  mockBudgetCategories,
  mockChecklistGroups,
  mockTripSummary,
  type ChecklistGroup,
} from '../data/mock'

export function AgendaPage() {
  const [checklist, setChecklist] = useState<ChecklistGroup[]>(() => structuredClone(mockChecklistGroups))

  const { done, total, pct } = useMemo(() => {
    const items = checklist.flatMap((g) => g.items)
    const d = items.filter((i) => i.done).length
    return { done: d, total: items.length, pct: Math.round((d / items.length) * 100) }
  }, [checklist])

  const savedPct = Math.round((mockTripSummary.budgetSaved / mockTripSummary.budgetTotal) * 100)

  function toggleItem(id: string) {
    setChecklist((prev) =>
      prev.map((g) => ({
        ...g,
        items: g.items.map((it) => (it.id === id ? { ...it, done: !it.done } : it)),
      })),
    )
  }

  return (
    <main className="page-main">
      <div className="vc-section-head" style={{ marginBottom: 6 }}>
        <h1 className="vc-page-title">Agenda de Kioto</h1>
        <span className="u-text-muted" style={{ fontSize: 14 }}>
          {mockTripSummary.dates} · {mockTripSummary.days} días
        </span>
      </div>
      <p className="vc-page-lead">
        {done} de {total} tareas completadas. Vais muy bien.
      </p>

      <div className="agenda-metrics">
        <div className="agenda-metric-card">
          <div className="agenda-metric-head">
            <span>Progreso general</span>
            <span className="agenda-metric-value" style={{ color: '#3b82f6' }}>
              {pct}%
            </span>
          </div>
          <div className="vc-progress-track">
            <div className="vc-progress-fill vc-progress-fill--blue" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="agenda-metric-card">
          <div className="agenda-metric-head">
            <span>Ilusión del equipo</span>
            <span className="agenda-metric-value" style={{ color: '#8b5cf6' }}>
              {mockTripSummary.energyPct}%
            </span>
          </div>
          <div className="vc-progress-track">
            <div
              className="vc-progress-fill vc-progress-fill--purple"
              style={{ width: `${mockTripSummary.energyPct}%` }}
            />
          </div>
        </div>
        <div className="agenda-metric-card">
          <div className="agenda-metric-head">
            <span>Presupuesto</span>
            <span className="agenda-metric-value">€{mockTripSummary.budgetTotal.toLocaleString('es-ES')}</span>
          </div>
          <p className="u-text-muted" style={{ fontSize: 13, marginBottom: 10 }}>
            €{mockTripSummary.budgetSaved.toLocaleString('es-ES')} ahorrados · {savedPct}%
          </p>
          <div className="vc-progress-track">
            <div className="vc-progress-fill vc-progress-fill--gold" style={{ width: `${savedPct}%` }} />
          </div>
        </div>
      </div>

      <div className="agenda-layout">
        <div className="agenda-checklist-card">
          <div className="agenda-checklist-head">
            <h2>Checklist del viaje</h2>
            <span className="vc-chip">
              {done}/{total}
            </span>
          </div>
          {checklist.map((grp) => (
            <div key={grp.name} style={{ marginBottom: 18 }}>
              <div className="vc-check-group-title">{grp.name}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {grp.items.map((it) => (
                  <div key={it.id} className="vc-check-row" onClick={() => toggleItem(it.id)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && toggleItem(it.id)}>
                    <div className={`vc-check-box${it.done ? ' is-done' : ''}`}>{it.done ? '✓' : ''}</div>
                    <span className={`vc-check-label${it.done ? ' is-done' : ''}`}>{it.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="agenda-side-stack">
          <div className="vc-card">
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 19, margin: '0 0 16px' }}>
              Presupuesto por categoría
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {mockBudgetCategories.map((b) => (
                <div key={b.name}>
                  <div className="agenda-budget-row">
                    <span style={{ fontWeight: 600 }}>{b.name}</span>
                    <span className="u-text-muted">€{b.amount.toLocaleString('es-ES')}</span>
                  </div>
                  <div className="vc-progress-track vc-progress-track--sm">
                    <div
                      className="vc-progress-fill"
                      style={{ width: `${Math.round((b.amount / 1200) * 100)}%`, background: b.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="agenda-feature-teaser">
            <span className="agenda-feature-badge">PRÓXIMAMENTE</span>
            <div className="agenda-feature-icon">IA</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, margin: '0 0 8px' }}>
              Asistente IA de itinerarios
            </h3>
            <p className="u-text-muted" style={{ fontSize: 14, lineHeight: 1.5, margin: '0 0 16px' }}>
              Genera un plan día a día de Kioto según vuestro presupuesto e intereses. En desarrollo.
            </p>
            <Link className="vc-btn-secondary vc-btn-secondary--sm" to="/roadmap">
              Ver en el roadmap →
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
