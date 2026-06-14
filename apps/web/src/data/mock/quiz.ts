export const mockQuizQuestions = [
  {
    q: '¿Qué tipo de plan te atrae más?',
    options: [
      { label: 'Playa y descanso', key: 'relax' as const },
      { label: 'Montañas y caminatas', key: 'aventura' as const },
      { label: 'Ciudad y cultura', key: 'social' as const },
    ],
  },
  {
    q: 'Tu ritmo ideal de viaje es…',
    options: [
      { label: 'Sin afán, con siestas', key: 'relax' as const },
      { label: 'Activo todo el día', key: 'aventura' as const },
      { label: 'Flexible, con planes compartidos', key: 'social' as const },
    ],
  },
  {
    q: '¿Dónde te gustaría alojarte?',
    options: [
      { label: 'Cabañas tranquilas', key: 'relax' as const },
      { label: 'Lugares cerca de la naturaleza', key: 'aventura' as const },
      { label: 'Zonas céntricas con ambiente', key: 'social' as const },
    ],
  },
  {
    q: '¿Qué recuerdo te gustaría traer de vuelta?',
    options: [
      { label: 'Sensación de paz total', key: 'relax' as const },
      { label: 'Una historia intensa que contar', key: 'aventura' as const },
      { label: 'Nuevas amistades y risas', key: 'social' as const },
    ],
  },
  {
    q: 'Tu presupuesto ideal para una semana…',
    options: [
      { label: 'Moderado, priorizando descanso', key: 'relax' as const },
      { label: 'Invertido en experiencias únicas', key: 'aventura' as const },
      { label: 'Balanceado entre comida y actividades', key: 'social' as const },
    ],
  },
]

export const mockQuizResults = {
  relax: {
    title: 'Tu próximo destino podría ser: Tulum, México',
    desc: 'Buscas calma, mar turquesa y espacios para reconectar contigo. Un resort eco o un hotel boutique frente al Caribe encajaría perfecto.',
    imageSrc:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    highlights: ['Playa', 'Wellness', 'Atardeceres'],
  },
  aventura: {
    title: 'Tu próximo destino podría ser: Cusco, Perú',
    desc: 'Tu energía pide rutas, altura y experiencias intensas. Machu Picchu, Valle Sagrado y comida local te esperan.',
    imageSrc:
      'https://images.unsplash.com/photo-1526392066635-0a7868ea7af2?auto=format&fit=crop&w=900&q=80',
    highlights: ['Trekking', 'Historia', 'Gastronomía'],
  },
  social: {
    title: 'Tu próximo destino podría ser: Medellín, Colombia',
    desc: 'Te va la cultura local, la buena conversación y la vida urbana. Barrios creativos, café de especialidad y noches con música.',
    imageSrc:
      'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=900&q=80',
    highlights: ['Cultura', 'Vida nocturna', 'Clima perfecto'],
  },
}

export type QuizKey = keyof typeof mockQuizResults

export const mockQuizLastResult = {
  winner: 'relax' as QuizKey,
  completedAt: '2026-06-08T18:22:00',
}

export const mockQuizDestinations = [
  { name: 'Tulum', country: 'México', style: 'relax' as QuizKey },
  { name: 'Cusco', country: 'Perú', style: 'aventura' as QuizKey },
  { name: 'Medellín', country: 'Colombia', style: 'social' as QuizKey },
  { name: 'Bali', country: 'Indonesia', style: 'relax' as QuizKey },
  { name: 'Islandia', country: 'Islandia', style: 'aventura' as QuizKey },
  { name: 'Lisboa', country: 'Portugal', style: 'social' as QuizKey },
]
