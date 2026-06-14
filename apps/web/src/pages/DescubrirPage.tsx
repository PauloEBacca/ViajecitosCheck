import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TravelImage } from '../components/ui/TravelImage'
import { KYOTO_HERO } from '../lib/travelImages'
import { mockQuizQuestions } from '../data/mock'

export function DescubrirPage() {
  const navigate = useNavigate()
  const [quizQ, setQuizQ] = useState(0)
  const quizActive = quizQ < mockQuizQuestions.length
  const quizDone = quizQ >= mockQuizQuestions.length
  const current = mockQuizQuestions[quizQ] ?? mockQuizQuestions[0]
  const progress = Math.round((quizQ / mockQuizQuestions.length) * 100)

  function pickOption() {
    setQuizQ((q) => q + 1)
  }

  function restartQuiz() {
    setQuizQ(0)
  }

  function addKiotoFromQuiz() {
    navigate('/mapa-suenos')
  }

  return (
    <main className="page-main page-main--narrow">
      <h1 className="vc-page-title u-text-center">Descubre tu próximo destino</h1>
      <p className="vc-page-lead u-text-center">5 preguntas rápidas para encontrar el viaje que te llama.</p>

      {quizActive && (
        <div className="quiz-card">
          <div className="quiz-head">
            <span style={{ fontSize: 13, fontWeight: 700, color: '#3b82f6' }}>
              Pregunta {Math.min(quizQ + 1, 5)} de 5
            </span>
          </div>
          <div className="vc-progress-track vc-progress-track--sm" style={{ marginBottom: 24 }}>
            <div className="vc-progress-fill vc-progress-fill--blue" style={{ width: `${progress}%` }} />
          </div>
          <h2 className="quiz-question">{current.q}</h2>
          <div className="quiz-options">
            {current.opts.map((label) => (
              <button key={label} type="button" className="quiz-option" onClick={pickOption}>
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {quizDone && (
        <div className="quiz-result">
          <div className="quiz-result-hero">
            <TravelImage src={KYOTO_HERO} seed="kyoto" alt="Kioto" />
            <div className="quiz-result-shade" />
            <div className="quiz-result-caption">
              <span className="vc-chip vc-chip--yellow">TU DESTINO IDEAL</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 34, margin: '10px 0 0' }}>
                Kioto, Japón
              </h2>
            </div>
          </div>
          <div className="quiz-result-panel">
            <p style={{ fontSize: 16, lineHeight: 1.6, margin: 0 }}>
              Buscas cultura que se respira despacio, templos al amanecer y sabores nuevos en buena compañía. Kioto
              es exactamente eso: tradición viva, jardines zen y una calma que se queda contigo.
            </p>
            <div className="quiz-result-actions">
              <button type="button" className="vc-btn-primary vc-btn-primary--sm" onClick={addKiotoFromQuiz}>
                Añadir a mi mapa de sueños
              </button>
              <button type="button" className="vc-btn-secondary vc-btn-secondary--sm" onClick={restartQuiz}>
                Repetir test
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
