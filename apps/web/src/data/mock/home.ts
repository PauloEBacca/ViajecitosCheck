import { mockChecklistSections } from './checklist'

const allItems = mockChecklistSections.flatMap((s) => s.items)
const done = allItems.filter((i) => i.checked).length

export const mockHomeProgress = {
  percent: Math.round((done / allItems.length) * 100),
  done,
  total: allItems.length,
}

export const mockCountdown = {
  tripDate: '2026-08-15',
  daysLeft: 62,
  message: 'Faltan 62 días para Kioto. Tu checklist va al 49% — ¡vas muy bien!',
  phases: [
    { label: 'Hoy', text: 'Revisa documentos y seguro de viaje.' },
    { label: '30 días antes', text: 'Confirma ryokan y traslados desde KIX.' },
    { label: '7 días antes', text: 'Haz check-in, imprime reservas y arma la maleta.' },
  ],
}

export const mockFutureSelf =
  'Recuerda respirar profundo al aterrizar en Osaka. Este viaje lo planeaste con calma durante meses — no necesitas correr. Camina lento por Gion, prueba el matcha sin prisa y guarda un momento solo para ti y Mateo. Te lo mereces.'

export const mockMoments = [
  'Reservamos vuelos BOG → KIX con escala en Madrid',
  'Completamos el 49% del checklist de preparación',
  'Encontramos ryokan en Higashiyama con onsen privado',
  'Probamos okonomiyaki en un restaurante de prueba en Bogotá',
  'Ahorramos $510.000 en mayo — récord del plan',
  'Mateo aprendió a decir "arigatou gozaimasu"',
]

export const mockRetos = [
  { id: 'r1', text: 'Aprender 10 frases básicas en japonés', done: true },
  { id: 'r2', text: 'Armar playlist "Rumbo a Kioto" (30 canciones)', done: true },
  { id: 'r3', text: 'Probar receta de ramen en casa', done: false },
  { id: 'r4', text: 'Crear álbum de inspiración en Pinterest', done: false },
  { id: 'r5', text: 'Visitar exposición de cultura japonesa en la ciudad', done: true },
  { id: 'r6', text: 'Leer una novela ambientada en Japón', done: false },
]

export const mockHappiness = {
  count: 12,
  goalToday: 2,
  goalTarget: 3,
  streakDays: 4,
  lastMoment: '14 jun 2026, 10:32',
  bestDay: { date: '8 jun 2026', count: 5 },
  recentDays: ['14 jun', '13 jun', '12 jun', '11 jun', '8 jun'],
}

export const mockTestimonials = [
  {
    quote: 'Pasé de ideas sueltas a un plan claro en menos de una semana.',
    author: 'Mariana',
    city: 'Medellín',
  },
  {
    quote: 'El mapa de sueños me ayudó a priorizar destinos y a ahorrar con enfoque.',
    author: 'Carlos',
    city: 'Bogotá',
  },
  {
    quote: 'Se siente como una app premium: ordenada, motivadora y muy visual.',
    author: 'Daniela',
    city: 'Cali',
  },
  {
    quote: 'La agenda me quitó la ansiedad de última hora. Todo estaba listo.',
    author: 'Andrea',
    city: 'Barranquilla',
  },
]

export const mockBenefits = [
  {
    icon: '✈️',
    title: 'Planea → organiza tu viaje',
    desc: 'Ordena documentos, transporte y checklist en un solo lugar.',
  },
  {
    icon: '💰',
    title: 'Avanza → mide tu progreso',
    desc: 'Marca lo que llevas listo y siente el avance real.',
  },
  {
    icon: '💛',
    title: 'Cumple → celebra tu logro',
    desc: 'Cuando un sueño se cumple, lo celebras con intención.',
  },
]

export const mockExploreCategories = [
  {
    title: 'Agenda',
    desc: 'Checklist, documentos y pendientes esenciales para salir tranquilo.',
    to: '/agenda',
  },
  {
    title: 'Mapa de sueños',
    desc: 'Destinos que sueñas, prioridades claras y un vistazo a lo que viene.',
    to: '/mapa-suenos',
  },
  {
    title: 'Progreso',
    desc: 'Una barra que refleja tu avance según lo que marques en la agenda.',
    to: '/agenda',
  },
  {
    title: 'Felicidad',
    desc: 'Celebra cada logro y convierte el camino en parte del recuerdo.',
    to: '/',
  },
]

export const mockRecentBlogTeaser = {
  title: 'Primer día en Kioto — borrador emocionado',
  excerpt: 'Ya casi estamos ahí. Anoté todo lo que quiero sentir al pisar Gion por primera vez…',
  date: '12 jun 2026',
}
