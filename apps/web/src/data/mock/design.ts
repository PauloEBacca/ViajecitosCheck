export type ChecklistItem = { id: string; label: string; done: boolean }
export type ChecklistGroup = { name: string; items: ChecklistItem[] }

export const mockChecklistGroups: ChecklistGroup[] = [
  {
    name: 'Documentos',
    items: [
      { id: 'd1', label: 'Pasaporte vigente', done: true },
      { id: 'd2', label: 'Exención de visado Japón', done: true },
      { id: 'd3', label: 'Seguro de viaje contratado', done: true },
      { id: 'd4', label: 'Copias digitales de documentos', done: true },
      { id: 'd5', label: 'Carné de conducir internacional', done: false },
    ],
  },
  {
    name: 'Reservas',
    items: [
      { id: 'r1', label: 'Vuelos Madrid – Osaka', done: true },
      { id: 'r2', label: 'Hotel en Gion (5 noches)', done: true },
      { id: 'r3', label: 'Ryokan tradicional (2 noches)', done: true },
      { id: 'r4', label: 'JR Pass 14 días', done: true },
      { id: 'r5', label: 'Tour Fushimi Inari al amanecer', done: false },
      { id: 'r6', label: 'Cena kaiseki reservada', done: false },
      { id: 'r7', label: 'Entradas museo Studio Ghibli', done: false },
    ],
  },
  {
    name: 'Dinero',
    items: [
      { id: 'm1', label: 'Cambiar euros a yenes', done: true },
      { id: 'm2', label: 'Tarjeta sin comisiones', done: true },
      { id: 'm3', label: 'Presupuesto diario fijado', done: true },
      { id: 'm4', label: 'App de gastos compartidos', done: false },
    ],
  },
  {
    name: 'Equipaje',
    items: [
      { id: 'e1', label: 'Maleta facturable', done: true },
      { id: 'e2', label: 'Adaptador de enchufe Japón', done: true },
      { id: 'e3', label: 'Calzado cómodo para caminar', done: true },
      { id: 'e4', label: 'Ropa para 14 días', done: false },
      { id: 'e5', label: 'Paraguas plegable', done: false },
      { id: 'e6', label: 'Botiquín básico', done: false },
    ],
  },
  {
    name: 'Salud',
    items: [
      { id: 's1', label: 'Vacunas al día', done: true },
      { id: 's2', label: 'Medicación personal', done: true },
      { id: 's3', label: 'Mascarillas', done: true },
      { id: 's4', label: 'Seguro médico activado', done: false },
    ],
  },
  {
    name: 'Conectividad',
    items: [
      { id: 'c1', label: 'eSIM de datos para Japón', done: false },
      { id: 'c2', label: 'Google Maps offline', done: false },
      { id: 'c3', label: 'Traductor offline', done: false },
    ],
  },
  {
    name: 'Experiencias',
    items: [
      { id: 'x1', label: 'Lista de templos imprescindibles', done: false },
      { id: 'x2', label: 'Ruta gastronómica de Nishiki', done: false },
      { id: 'x3', label: 'Onsen seleccionado', done: false },
      { id: 'x4', label: 'Reserva teatro Kabuki', done: false },
      { id: 'x5', label: 'Excursión a Arashiyama', done: false },
      { id: 'x6', label: 'Souvenirs planificados', done: false },
    ],
  },
]

export const mockBudgetCategories = [
  { name: 'Vuelos', amount: 1200, color: '#3b82f6' },
  { name: 'Alojamiento', amount: 1100, color: '#8b5cf6' },
  { name: 'Comida', amount: 700, color: '#f59e0b' },
  { name: 'Transporte (JR Pass)', amount: 450, color: '#3b82f6' },
  { name: 'Experiencias', amount: 500, color: '#8b5cf6' },
  { name: 'Extras', amount: 250, color: '#f59e0b' },
]

export const mockTripSummary = {
  destination: 'Kioto',
  country: 'Japón',
  dates: '15–28 ago 2026',
  days: 14,
  budgetTotal: 4200,
  budgetSaved: 2450,
  energyPct: 72,
  daysUntil: 62,
  prepPct: 49,
}

export type DreamDestination = {
  id: string
  name: string
  country: string
  tag: string
  imageId: string
  seed: string
  fav: boolean
}

export const mockDreamDestinations: DreamDestination[] = [
  { id: 'k', name: 'Kioto', country: 'Japón', tag: 'Cultura', imageId: '1493976040374-85c8e12f0c0e', seed: 'kyoto', fav: true },
  { id: 'sa', name: 'Santorini', country: 'Grecia', tag: 'Playa', imageId: '1570077188670-e3a8d69ac5ff', seed: 'santorini', fav: false },
  { id: 'pa', name: 'Patagonia', country: 'Argentina', tag: 'Naturaleza', imageId: '1531794343595-d3a0e3b4f6c4', seed: 'patagonia', fav: true },
  { id: 'ba', name: 'Bali', country: 'Indonesia', tag: 'Playa', imageId: '1537953773345-d172ccf13cf1', seed: 'bali', fav: false },
  { id: 'li', name: 'Lisboa', country: 'Portugal', tag: 'Ciudad', imageId: '1585208798174-6cedd86e019a', seed: 'lisbon', fav: false },
  { id: 'is', name: 'Islandia', country: 'Islandia', tag: 'Aventura', imageId: '1504829857797-ddff29c27927', seed: 'iceland', fav: false },
  { id: 'ma', name: 'Marrakech', country: 'Marruecos', tag: 'Cultura', imageId: '1597212618440-806262de4f6b', seed: 'marrakech', fav: false },
  { id: 'nz', name: 'Nueva Zelanda', country: 'Nueva Zelanda', tag: 'Aventura', imageId: '1469521669194-babb45599def', seed: 'newzealand', fav: false },
]

export const mockHomeRituals = [
  {
    mark: '語',
    bg: 'linear-gradient(135deg,#3b82f6,#8b5cf6)',
    title: '10 min de japonés',
    desc: 'Cada mañana, una palabra nueva antes del café.',
  },
  {
    mark: '€',
    bg: 'linear-gradient(135deg,#8b5cf6,#f59e0b)',
    title: 'Ahorro semanal',
    desc: '€120 al sobre del viaje, todos los domingos.',
  },
  {
    mark: '✦',
    bg: 'linear-gradient(135deg,#3b82f6,#f59e0b)',
    title: 'Domingo de inspiración',
    desc: 'Un artículo o vídeo de Kioto en pareja.',
  },
]

export const mockHomeStats = [
  { value: '49%', label: 'Preparativos listos', color: '#3b82f6' },
  { value: '62', label: 'Días para Kioto', color: '#8b5cf6' },
  { value: '€2.450', label: 'Ahorrados', color: '#f59e0b' },
]

export type BlogPost = {
  id: string
  title: string
  author: string
  date: string
  excerpt: string
  imageId: string
  seed: string
}

export const mockBlogPosts: BlogPost[] = [
  { id: 'p1', title: 'Por qué elegimos Kioto', author: 'Laura', date: '12 jun', excerpt: 'Cuando Mateo señaló Japón en el mapa, supimos que el sueño tenía nombre y fecha.', imageId: '1493976040374-85c8e12f0c0e', seed: 'post0' },
  { id: 'p2', title: 'Nuestro primer mes ahorrando', author: 'Mateo', date: '5 jun', excerpt: '€120 a la semana en un sobre digital. Pequeño, constante, imparable.', imageId: '1554224155-6726b3ff858f', seed: 'post1' },
  { id: 'p3', title: 'El miedo a volar (y cómo lo vencemos)', author: 'Laura', date: '28 may', excerpt: 'Doce horas de vuelo asustan menos cuando piensas en lo que hay al aterrizar.', imageId: '1436491865332-7a61a109cc05', seed: 'post2' },
  { id: 'p4', title: 'Aprendiendo hiragana juntos', author: 'Mateo', date: '19 may', excerpt: 'Una tarjeta nueva cada día. Ya pedimos té sin señalar la carta.', imageId: '1528164344705-47542687000d', seed: 'post3' },
  { id: 'p5', title: 'La lista que lo cambió todo', author: 'Laura', date: '10 may', excerpt: '35 tareas convirtieron una idea bonita en un plan de verdad.', imageId: '1484417894907-623942c8ee29', seed: 'post4' },
  { id: 'p6', title: 'Lo que esperamos sentir en Fushimi Inari', author: 'Mateo', date: '2 may', excerpt: 'Miles de torii rojos y, entre ellos, dos personas cumpliendo una promesa.', imageId: '1545569341-9eb8b30979d9', seed: 'post5' },
]

export const mockInspHero = {
  imageId: '1493976040374-85c8e12f0c0e',
  seed: 'kyoto-guide',
  category: 'GUÍA',
  title: 'Kioto en 14 días: la guía emocional para no perderte nada',
  excerpt: 'Un recorrido pensado para sentir la ciudad sin agobios, con tiempo para los templos al amanecer y los callejones de Gion al atardecer.',
  read: '12 min',
}

export const mockInspArticles = [
  ['Cómo ahorrar 4.000€ para tu viaje soñado en un año', 'Finanzas', '6 min', '1554224155-6726b3ff858f'],
  ['Templos de Kioto que casi nadie visita', 'Cultura', '8 min', '1545569341-9eb8b30979d9'],
  ['Comer en Japón sin saber japonés', 'Gastronomía', '5 min', '1512621776951-a57141f2eefd'],
  ['El arte de viajar despacio', 'Filosofía', '7 min', '1469474968028-56623f02e42e'],
  ['Maleta para 14 días: la lista definitiva', 'Práctico', '4 min', '1553062407-98eeb64c6a62'],
  ['Onsen: etiqueta y secretos de los baños termales', 'Cultura', '6 min', '1540206395-68808572332f'],
  ['Fotografía de viaje con el móvil', 'Creatividad', '5 min', '1502920917128-1aa500764cbd'],
  ['Patagonia vs Islandia: ¿dónde ir primero?', 'Naturaleza', '9 min', '1504829857797-ddff29c27927'],
  ['Viajar en pareja sin discutir por el itinerario', 'Relaciones', '6 min', '1469854523086-cc02fe5d8800'],
] as const

export type Quote = { id: string; text: string; fav: boolean }

export const mockQuotes: Quote[] = [
  { id: 'q1', text: 'Cada billete es una promesa que te haces a ti mismo.', fav: true },
  { id: 'q2', text: 'No esperes el momento perfecto; haz perfecto el momento de partir.', fav: false },
  { id: 'q3', text: 'Los mapas se dibujan con los pies, no con las manos.', fav: false },
  { id: 'q4', text: 'El equipaje más ligero es el que deja fuera los miedos.', fav: true },
  { id: 'q5', text: 'Kioto no se visita, se respira.', fav: false },
  { id: 'q6', text: 'Ahorrar para un viaje también es viajar un poco cada día.', fav: false },
  { id: 'q7', text: 'Las mejores fotos son las que recuerdas sin mirarlas.', fav: false },
  { id: 'q8', text: 'Un idioma nuevo es una ventana más a la misma vista.', fav: false },
  { id: 'q9', text: 'Planear el viaje ya es estar de viaje.', fav: false },
  { id: 'q10', text: 'Las distancias se acortan cuando alguien te espera al otro lado.', fav: false },
  { id: 'q11', text: 'Perderse en una ciudad nueva es la forma más honesta de encontrarse.', fav: false },
  { id: 'q12', text: 'Hay templos que se visitan y otros que se llevan dentro.', fav: false },
  { id: 'q13', text: 'El sueño de Kioto empezó con una lista de tareas.', fav: false },
  { id: 'q14', text: 'Viajar despacio es la única manera de llegar lejos.', fav: false },
  { id: 'q15', text: 'Cada destino tachado es un miedo menos.', fav: false },
]

export const mockQuizQuestions = [
  { q: '¿Qué te mueve a viajar?', opts: ['Cultura y templos', 'Naturaleza salvaje', 'Playa y descanso', 'Gastronomía'] },
  { q: '¿Tu ritmo ideal de viaje?', opts: ['Tranquilo y contemplativo', 'Aventura sin parar', 'Equilibrado'] },
  { q: '¿Qué clima prefieres?', opts: ['Templado y suave', 'Frío y dramático', 'Cálido y soleado'] },
  { q: '¿Con quién viajas?', opts: ['En pareja', 'Solo/a', 'Con amigos', 'En familia'] },
  { q: '¿Qué recuerdo quieres llevarte?', opts: ['Paisajes únicos', 'Sabores nuevos', 'Paz interior', 'Historias para contar'] },
]

export type RoadmapFeature = {
  id: string
  icon: string
  title: string
  desc: string
  status: string
  statusBg: string
  statusColor: string
  iconBg: string
  votes: number
}

export const mockRoadmapFeatures: RoadmapFeature[] = [
  { id: 'f1', icon: 'IA', title: 'Asistente IA de itinerarios', desc: 'Genera un plan día a día según presupuesto, fechas e intereses de la pareja.', status: 'EN DESARROLLO', statusBg: 'rgba(34,197,94,.16)', statusColor: '#16a34a', iconBg: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', votes: 128 },
  { id: 'f2', icon: '€', title: 'Gastos compartidos en tiempo real', desc: 'Divide automáticamente los gastos entre Laura y Mateo y liquida saldos.', status: 'PRÓXIMAMENTE Q3', statusBg: 'rgba(255,214,10,.22)', statusColor: '#b45309', iconBg: 'linear-gradient(135deg,#8b5cf6,#3b82f6)', votes: 96 },
  { id: 'f3', icon: '✈', title: 'Reservas integradas', desc: 'Busca y reserva vuelos y alojamiento sin salir de la app.', status: 'INVESTIGACIÓN', statusBg: 'rgba(139,92,246,.18)', statusColor: '#7c3aed', iconBg: 'linear-gradient(135deg,#3b82f6,#f59e0b)', votes: 74 },
  { id: 'f4', icon: 'co', title: 'Viajes colaborativos', desc: 'Invita a amigos a un viaje compartido y planifica el checklist en equipo.', status: 'PRÓXIMAMENTE', statusBg: 'rgba(255,214,10,.22)', statusColor: '#b45309', iconBg: 'linear-gradient(135deg,#8b5cf6,#f59e0b)', votes: 61 },
  { id: 'f5', icon: '◷', title: 'Modo offline completo', desc: 'Agenda, mapa y documentos accesibles sin conexión durante el viaje.', status: 'PLANEADO', statusBg: 'rgba(59,130,246,.16)', statusColor: '#2563eb', iconBg: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', votes: 53 },
  { id: 'f6', icon: '★', title: 'Diario de viaje con fotos', desc: 'Convierte las reflexiones antes/después en un álbum con fotos y ubicaciones.', status: 'IDEA', statusBg: 'rgba(100,116,139,.18)', statusColor: '#475569', iconBg: 'linear-gradient(135deg,#f59e0b,#8b5cf6)', votes: 42 },
  { id: 'f7', icon: '📱', title: 'App móvil nativa', desc: 'Versión iOS y Android con notificaciones de recordatorios de tareas.', status: 'EN DESARROLLO', statusBg: 'rgba(34,197,94,.16)', statusColor: '#16a34a', iconBg: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', votes: 88 },
]

export const DREAM_TAG_OPTIONS = ['Cultura', 'Playa', 'Naturaleza', 'Ciudad', 'Aventura'] as const

export const IMAGE_POOL = [
  '1506905925346-21bda4d32df4',
  '1507525428034-b723cf961d3e',
  '1519681393784-d120267933ba',
  '1441974231531-c6227db76b6e',
  '1470770841072-f978cf4d019e',
  '1501785888041-af3ef285b470',
]
