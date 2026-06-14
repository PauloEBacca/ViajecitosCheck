export type MockQuote = {
  id: number
  text: string
  author: string | null
  mood?: string
}

export const mockQuotes: MockQuote[] = [
  { id: 1, text: 'El mundo es un libro y quien no viaja solo lee una página.', author: 'San Agustín', mood: 'Inspiración' },
  { id: 2, text: 'Viajar es vivir dos veces.', author: 'Hans Christian Andersen', mood: 'Aventura' },
  { id: 3, text: 'No hay viaje largo cuando el destino te emociona.', author: null, mood: 'Motivación' },
  { id: 4, text: 'Colecciona momentos, no cosas.', author: null, mood: 'Calma' },
  { id: 5, text: 'Cada viaje comienza con un solo paso fuera de casa.', author: null, mood: 'Motivación' },
  { id: 6, text: 'Viajar no es escapar de la vida: es evitar que la vida se te escape.', author: null, mood: 'Reflexión' },
  { id: 7, text: 'Cada destino te cambia de una forma que no esperabas.', author: null, mood: 'Transformación' },
  { id: 8, text: 'Primero sueñas el viaje; después, el viaje te transforma.', author: null, mood: 'Sueños' },
  { id: 9, text: 'No necesitas tenerlo todo resuelto para empezar a avanzar.', author: null, mood: 'Motivación' },
  { id: 10, text: 'Tu próxima aventura empieza con una decisión pequeña hoy.', author: null, mood: 'Acción' },
  { id: 11, text: 'Los recuerdos son la única riqueza que nadie te puede quitar.', author: 'Anónimo', mood: 'Calma' },
  { id: 12, text: 'Viaja ligero de equipaje y pesado de experiencias.', author: null, mood: 'Minimalismo' },
  { id: 13, text: 'El mapa no es el territorio, pero soñarlo ya te mueve.', author: null, mood: 'Sueños' },
  { id: 14, text: 'Donde vayas, ve con todo tu corazón.', author: 'Confucio', mood: 'Presencia' },
  { id: 15, text: 'La vida es corta y el mundo es ancho.', author: 'Isabel Allende', mood: 'Aventura' },
]

export const mockFavoriteQuoteIds = [1, 3, 6, 8, 14]

export const mockQuoteOfTheDay = mockQuotes[7]
