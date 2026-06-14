export type MockArticle = {
  title: string
  desc: string
  imageSrc: string
  category: string
  readMin: number
  featured?: boolean
}

export const mockInspiracionCategories = [
  'Todos',
  'Ciudades',
  'Naturaleza',
  'Pareja',
  'Presupuesto',
  'Roadtrip',
] as const

export const mockArticles: MockArticle[] = [
  {
    title: 'Ciudades que enamoran al caminar',
    desc: 'Rincones con callecitas, cafés y plazas para perderte sin prisa y reconectar.',
    imageSrc:
      'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=1200&q=80',
    category: 'Ciudades',
    readMin: 6,
    featured: true,
  },
  {
    title: 'Escapadas de naturaleza para respirar',
    desc: 'Destinos verdes para bajar el ritmo, descansar la mente y volver con energía.',
    imageSrc:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
    category: 'Naturaleza',
    readMin: 5,
  },
  {
    title: 'Rutas culturales con historia viva',
    desc: 'Museos, barrios y tradiciones locales para viajar con mirada curiosa.',
    imageSrc:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
    category: 'Ciudades',
    readMin: 8,
  },
  {
    title: 'Playas para resetear tu semana',
    desc: 'Ideas para viajes cortos junto al mar, con presupuesto y tiempos realistas.',
    imageSrc:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    category: 'Naturaleza',
    readMin: 4,
  },
  {
    title: 'Roadtrips memorables en pareja',
    desc: 'Qué llevar, cómo planear paradas y cómo hacer de la ruta parte del viaje.',
    imageSrc:
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80',
    category: 'Roadtrip',
    readMin: 7,
  },
  {
    title: 'Viajes sociales para hacer amigos',
    desc: 'Hostales, tours y actividades para conocer gente y sumar historias.',
    imageSrc:
      'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80',
    category: 'Ciudades',
    readMin: 5,
  },
  {
    title: 'Kioto en 5 días sin agobio',
    desc: 'Itinerario equilibrado: templos, mercados, día en Arashiyama y tiempo libre.',
    imageSrc:
      'https://images.unsplash.com/photo-1493976040374-85c8e912f1f7?auto=format&fit=crop&w=1200&q=80',
    category: 'Ciudades',
    readMin: 10,
  },
  {
    title: 'Viajar bien con presupuesto medio',
    desc: 'Trucos reales para vuelos, alojamiento y comida sin sacrificar experiencias.',
    imageSrc:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
    category: 'Presupuesto',
    readMin: 6,
  },
  {
    title: 'Escapadas románticas cerca de casa',
    desc: 'Fines de semana especiales sin volar lejos: hoteles con encanto y cenas con vista.',
    imageSrc:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    category: 'Pareja',
    readMin: 4,
  },
]
