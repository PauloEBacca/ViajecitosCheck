# Pantallas y contenido demo — ViajecitosCheck

Datos ficticios usados en la app React para que el mockup se sienta real.

**Usuarios:** Laura García + Mateo Ruiz  
**Viaje activo:** Kioto, Japón · 15–28 ago 2026 · 14 días

---

## 1. Home (`/`)

### Hero (2 columnas)
- **Título:** "Convierte tus sueños de viaje en experiencias reales"
- **Subtítulo:** "Organiza, sueña y celebra cada paso hacia tu próxima aventura con Laura y Mateo."
- **CTA primario:** "Ir a la agenda"
- **CTA secundario:** "Explorar mapa de sueños"
- **Imagen:** Templo japonés / Kioto (Unsplash style)

### Stats (4 pills)
| Métrica | Valor |
|---------|-------|
| Progreso checklist | 49% |
| Días para el viaje | ~430 |
| Destinos soñados | 8 |
| Posts en el blog | 6 |

### Sección Rituales
- **Cuenta regresiva:** "Faltan X días para Kioto"
- **Mensaje al futuro yo:** textarea con placeholder
- **Momentos de viaje:** lista corta
- **Retos viajeros:** chips/checklist ligero
- **Botón Felicidad:** contador + racha días

### Preview Mapa de sueños (3 cards)
1. Kioto, Japón — Alta — En proceso  
2. Santorini, Grecia — Alta — Sueño  
3. Patagonia, Argentina — Media — Sueño  

---

## 2. Agenda (`/agenda`)

### Header página
- **Título:** "Agenda del viaje"
- **Subtítulo:** "Kioto · 15–28 ago 2026"

### Barra progreso global
- **49%** completado (17/35 ítems)

### Energía del viaje
- Slider 0–100%, valor demo ~72%
- Label: "¿Qué tan emocionados están?"

### Checklist (4 categorías, grid 2×2)

**Documentos (8 ítems)**
- Pasaporte vigente ✓
- Visa / autorización electrónica
- Copias digitales en la nube ✓
- Seguro de viaje contratado
- …

**Reservas (9 ítems)**
- Vuelos ida y vuelta ✓
- Alojamiento Kioto ✓
- JR Pass / transporte local
- …

**Salud y equipaje (9 ítems)**
- Botiquín básico ✓
- Adaptadores enchufe Japón
- …

**Preparación final (9 ítems)**
- Lista restaurantes must-visit
- App traductor offline
- …

### Presupuesto
| Campo | Valor demo |
|-------|------------|
| Presupuesto total | €4.200 |
| Reserva del viaje | €800 |
| Ahorrado | €2.450 (~58%) |
| Filas ahorro | Ene €200, Feb €350, Mar €400… |

### Acciones footer
- Marcar todo · Desmarcar · Borrar progreso

---

## 3. Mapa de sueños (`/mapa-suenos`)

### Formulario (columna izquierda)
- Destino (text)
- Prioridad: Alta / Media / Baja
- Estado: Sueño / En proceso / Logrado
- Ambiente: playa, montaña, ciudad, cultura…
- Nota personal
- Imagen (upload)
- Botón "Añadir destino"

### Spotlight
- **Kioto, Japón** — foto hero, badge "Destacado"

### Filtros
- Todos · Sueño · En proceso · Logrado
- Botón "No sé a dónde ir" (aleatorio)

### Grid destinos (8 cards)

| Destino | Prioridad | Estado |
|---------|-----------|--------|
| Kioto, Japón | Alta | En proceso |
| Santorini, Grecia | Alta | Sueño |
| Patagonia, Argentina | Media | Sueño |
| Bali, Indonesia | Media | Sueño |
| Lisboa, Portugal | Baja | Logrado |
| Islandia | Alta | Sueño |
| Marrakech, Marruecos | Media | Sueño |
| Nueva Zelanda | Alta | Sueño |

Cada card: foto 4:3, overlay título, badges color prioridad.

---

## 4. Blog (`/blog`)

### Panel reflexión
- **Antes del viaje:** textarea
- **Después del viaje:** textarea (disabled/placeholder si no ha pasado)

### Form nuevo post
- Título, destino, fecha, texto, fotos múltiples

### Posts demo (6)

1. "Primer atardecer en Fushimi Inari" — Kioto — ago 2026  
2. "Café en Gion" — Kioto  
3. "El tren bala nos cambió la perspectiva" — Japón  
4. "Lisboa nos robó el corazón" — Lisboa (logrado)  
5. "Planificando el kimono day" — Kioto  
6. "Lista de templos imprescindibles" — Kioto  

Grid cards con thumbnail, fecha, extracto.

---

## 5. Inspiración (`/inspiracion`)

### Hero artículo destacado
- **Título:** "Japón en otoño: guía emocional para tu primer viaje"
- Imagen wide, categoría "Cultura"

### Grid artículos (9)
Temas: slow travel, presupuesto pareja, equipaje minimalista, destinos subestimados, rutas en tren, fotografía viajera, viajar sostenible, ciudades walkable, road trips.

Cada card: imagen, categoría pill, título, 2 líneas excerpt.

---

## 6. Frases (`/frases`)

### Quote principal (card grande)
Ejemplo: *"El mundo es un libro y quien no viaja solo lee una página."* — San Agustín

### Acciones
- "Otra frase" (aleatoria)
- Corazón favorito

### Favoritas demo (~5)
- Frases cortas inspiracionales sobre viaje, aventura, crecimiento personal.

### Grid secundario
- 15 frases en cards pequeñas glass.

---

## 7. Descubrir (`/descubre-tu-viaje`)

### Quiz (5 preguntas)
1. ¿Qué clima prefieres? (tropical / templado / frío / me da igual)
2. ¿Ritmo del viaje? (relax / mixto / intenso)
3. ¿Compañía ideal? (solo / pareja / amigos / familia)
4. ¿Presupuesto? (bajo / medio / alto)
5. ¿Qué te emociona más? (naturaleza / cultura / gastronomía / aventura)

### Resultado demo
- **Destino sugerido:** Kioto, Japón
- Imagen, párrafo explicativo, CTA "Añadir al mapa de sueños"

---

## Banner demo (global)

Texto: *"Vista previa con datos de demostración. Próximamente podrás crear tu perfil y guardar tu progreso."*

Estilo: pill dashed, fondo azul muy suave, icono info.

---

## Header / usuario

- Avatar Laura (inicial "L" o foto)
- Toggle tema claro/oscuro (sol/luna)
- Nav activo resaltado con underline o pill azul
