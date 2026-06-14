export type MockDream = {
  id: string
  place: string
  priority: 'alta' | 'media' | 'baja'
  status: 'sueno' | 'en_proceso' | 'logrado'
  mood: 'relax' | 'aventura' | 'social' | 'desconexion'
  note: string
  imageSrc: string
  targetYear?: number
  estimatedBudget?: string
}

export const mockDreams: MockDream[] = [
  {
    id: '1',
    place: 'Kioto, Japón',
    priority: 'alta',
    status: 'en_proceso',
    mood: 'relax',
    note: 'Templos al amanecer, arroz con matcha y un ryokan con onsen. Nuestro gran viaje de 2026.',
    imageSrc:
      'https://images.unsplash.com/photo-1493976040374-85c8e912f1f7?auto=format&fit=crop&w=900&q=80',
    targetYear: 2026,
    estimatedBudget: '$3.2M',
  },
  {
    id: '2',
    place: 'Patagonia, Chile',
    priority: 'alta',
    status: 'sueno',
    mood: 'aventura',
    note: 'Trekking en Torres del Paine, glaciares y cielos limpios.',
    imageSrc:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
    targetYear: 2027,
    estimatedBudget: '$4.8M',
  },
  {
    id: '3',
    place: 'Lisboa, Portugal',
    priority: 'media',
    status: 'sueno',
    mood: 'social',
    note: 'Alfama, pasteles de nata y fado en una taberna pequeña.',
    imageSrc:
      'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=900&q=80',
    targetYear: 2027,
    estimatedBudget: '$2.1M',
  },
  {
    id: '4',
    place: 'Cartagena, Colombia',
    priority: 'media',
    status: 'logrado',
    mood: 'social',
    note: 'Lo vivimos en julio 2024. Queremos volver con más tiempo.',
    imageSrc:
      'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=900&q=80',
    targetYear: 2024,
    estimatedBudget: '$1.6M',
  },
  {
    id: '5',
    place: 'Reykjavik, Islandia',
    priority: 'media',
    status: 'sueno',
    mood: 'desconexion',
    note: 'Auroras boreales, aguas termales y carreteras vacías.',
    imageSrc:
      'https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=900&q=80',
    targetYear: 2028,
    estimatedBudget: '$5.5M',
  },
  {
    id: '6',
    place: 'Bali, Indonesia',
    priority: 'baja',
    status: 'sueno',
    mood: 'relax',
    note: 'Arrozales, yoga al amanecer y playas tranquilas.',
    imageSrc:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
    targetYear: 2029,
    estimatedBudget: '$2.8M',
  },
  {
    id: '7',
    place: 'Ciudad de México',
    priority: 'baja',
    status: 'en_proceso',
    mood: 'social',
    note: 'Tacos, museos y escapada urbana de fin de semana.',
    imageSrc:
      'https://images.unsplash.com/photo-1518659526054-054a867208f6?auto=format&fit=crop&w=900&q=80',
    targetYear: 2026,
    estimatedBudget: '$900K',
  },
  {
    id: '8',
    place: 'Marrakech, Marruecos',
    priority: 'media',
    status: 'sueno',
    mood: 'aventura',
    note: 'Zocos, desierto y té de menta al atardecer.',
    imageSrc:
      'https://images.unsplash.com/photo-1489749798303-4fea3ae63d43?auto=format&fit=crop&w=900&q=80',
    targetYear: 2027,
    estimatedBudget: '$2.4M',
  },
]

export const mockDreamStats = {
  total: mockDreams.length,
  enProceso: mockDreams.filter((d) => d.status === 'en_proceso').length,
  logrados: mockDreams.filter((d) => d.status === 'logrado').length,
  suenos: mockDreams.filter((d) => d.status === 'sueno').length,
}

export const priorityLabels = { alta: 'Alta', media: 'Media', baja: 'Baja' } as const
export const statusLabels = {
  sueno: 'Sueño',
  en_proceso: 'En proceso',
  logrado: 'Logrado',
} as const
export const moodLabels = {
  relax: 'Relax',
  aventura: 'Aventura',
  social: 'Social',
  desconexion: 'Desconexión',
} as const
