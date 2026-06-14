export type ChecklistItem = { id: string; label: string; checked: boolean }

export type ChecklistSection = {
  id: string
  title: string
  items: ChecklistItem[]
}

export const mockChecklistSections: ChecklistSection[] = [
  {
    id: 'docs',
    title: 'Documentos e identidad',
    items: [
      { id: 'd1', label: 'Pasaporte o documento de identidad vigente', checked: true },
      { id: 'd2', label: 'Visa o permisos del destino (si aplica)', checked: true },
      { id: 'd3', label: 'Licencia de conducir internacional (si vas a manejar)', checked: false },
      { id: 'd4', label: 'Copias digitales / escaneos de documentos en la nube', checked: true },
      { id: 'd5', label: 'Seguro de viaje contratado y número de emergencia', checked: false },
    ],
  },
  {
    id: 'book',
    title: 'Reservas y transporte',
    items: [
      { id: 'b1', label: 'Vuelos, tren o bus: billetes confirmados e itinerario', checked: true },
      { id: 'b2', label: 'Hotel o alojamiento con confirmación y dirección', checked: true },
      { id: 'b3', label: 'Traslado aeropuerto–hotel o alquiler de coche', checked: false },
      { id: 'b4', label: 'Check-in online del vuelo (cuando esté disponible)', checked: false },
      { id: 'b5', label: 'Asiento, equipaje de mano y facturado según aerolínea', checked: true },
    ],
  },
  {
    id: 'stay',
    title: 'Salud, equipaje y detalles',
    items: [
      { id: 'h1', label: 'Vacunas o certificados requeridos en el destino', checked: false },
      { id: 'h2', label: 'Medicamentos con receta y dosis suficientes', checked: true },
      { id: 'h3', label: 'Botiquín básico (analgesia, digestivo, curitas…)', checked: false },
      { id: 'h4', label: 'Protección solar e hidratación para el clima', checked: true },
      { id: 'p1', label: 'Ropa acorde al clima y actividades planeadas', checked: false },
      { id: 'p2', label: 'Calzado cómodo y, si hace falta, formal o de agua', checked: false },
      { id: 'p3', label: 'Artículos de aseo en tamaño de viaje', checked: true },
      { id: 'p4', label: 'Adaptadores de enchufe y cargadores', checked: true },
      { id: 'p5', label: 'Bolsa de mano con lo esencial por si pierdes la maleta', checked: false },
    ],
  },
  {
    id: 'final',
    title: 'Preparación final',
    items: [
      { id: 'm1', label: 'Avisar al banco del uso de tarjetas en el extranjero', checked: false },
      { id: 'm2', label: 'Efectivo local o divisas / plan de retiros', checked: false },
      { id: 'm3', label: 'Roaming, eSIM o datos móviles en destino', checked: true },
      { id: 'm4', label: 'Apps útiles: mapas, traductor, moneda, transporte', checked: true },
      { id: 'ho1', label: 'Regar plantas, comida de mascotas, llaves a alguien de confianza', checked: false },
      { id: 'ho2', label: 'Desenchufar lo innecesario, cerrar gas/agua si aplica', checked: false },
      { id: 'ho3', label: 'Basura fuera, nevera revisada, alarmas activadas', checked: false },
      { id: 'ho4', label: 'Alarma de despertador y salida con margen al aeropuerto/estación', checked: false },
      { id: 'e1', label: 'Entradas a museos, tours o eventos reservados', checked: true },
      { id: 'e2', label: 'Lista de lugares y restaurantes que quieres visitar', checked: true },
      { id: 'e3', label: 'Contacto de emergencia en el país y en casa', checked: false },
    ],
  },
]

export const mockTripEnergy = 68
