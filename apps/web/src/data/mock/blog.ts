export type MockBlogPost = {
  id: string
  title: string
  destination: string
  tripDate: string
  body: string
  imageSrc: string
  extraImages?: string[]
  tags: string[]
}

export const mockBlogPosts: MockBlogPost[] = [
  {
    id: '1',
    title: 'Primer día en Kioto — borrador emocionado',
    destination: 'Kioto, Japón',
    tripDate: '2026-08-15',
    body: 'Aún no hemos llegado, pero ya anoté lo que quiero sentir: caminar lento, oler el incienso en los templos y tomarnos un café sin mirar el reloj.',
    imageSrc:
      'https://images.unsplash.com/photo-1493976040374-85c8e912f1f7?auto=format&fit=crop&w=900&q=80',
    tags: ['planificación', 'Kioto', 'pareja'],
  },
  {
    id: '2',
    title: 'Atardecer en Cartagena',
    destination: 'Cartagena, Colombia',
    tripDate: '2024-07-22',
    body: 'Desde las murallas vimos el sol caer sobre el mar. Ceviche, salsa en la plaza y la sensación de que el tiempo se había detenido.',
    imageSrc:
      'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=900&q=80',
    extraImages: [
      'https://images.unsplash.com/photo-1526778548025-fa2faa8e0f8a?auto=format&fit=crop&w=400&q=80',
    ],
    tags: ['playa', 'Colombia', 'recuerdo'],
  },
  {
    id: '3',
    title: 'Roadtrip por el Pacífico',
    destination: 'Nuquí → Bahía Solano',
    tripDate: '2025-01-18',
    body: 'Ballenas, palmeras y carreteras mojadas. Paramos donde quisimos y comimos pescado frito en un pueblo sin señal.',
    imageSrc:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    tags: ['naturaleza', 'roadtrip', 'aventura'],
  },
  {
    id: '4',
    title: 'Madrid en 48 horas',
    destination: 'Madrid, España',
    tripDate: '2025-03-09',
    body: 'Escapada corta: churros en San Ginés, Prado por la mañana y tapas en La Latina hasta tarde.',
    imageSrc:
      'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=900&q=80',
    tags: ['Europa', 'city break', 'gastronomía'],
  },
  {
    id: '5',
    title: 'Amanecer en el Tayrona',
    destination: 'Parque Tayrona, Colombia',
    tripDate: '2023-12-28',
    body: 'Nos despertó el sonido del mar. Caminamos descalzos hasta la playa antes de que llegara nadie más.',
    imageSrc:
      'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=900&q=80',
    extraImages: [
      'https://images.unsplash.com/photo-1473496163314-62f114114974?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80',
    ],
    tags: ['Colombia', 'playa', 'naturaleza'],
  },
  {
    id: '6',
    title: 'Notas para el ryokan',
    destination: 'Kioto, Japón',
    tripDate: '2026-06-01',
    body: 'Lista de lo que no quiero olvidar: yukata, onsen antes de cenar, reglas del silencio y dejar propina en sobrecito.',
    imageSrc:
      'https://images.unsplash.com/photo-1528360983277-768d6d7d1a7d?auto=format&fit=crop&w=900&q=80',
    tags: ['Kioto', 'tips', 'planificación'],
  },
]

export const mockReflection = {
  before:
    'Quiero desconectar del trabajo, bajar el ritmo y sentir que estoy realmente de vacaciones. Tengo miedo de llegar agotada.',
  after:
    'Volví con la mente más clara, recuerdos compartidos con Mateo y la certeza de que planear con calma valió la pena.',
  updatedAt: '2026-06-10',
}

export const mockBlogStats = {
  totalPosts: mockBlogPosts.length,
  countries: 4,
  photos: mockBlogPosts.reduce((n, p) => n + 1 + (p.extraImages?.length ?? 0), 0),
}
