# Análisis del proyecto ViajecitosCheck

> Documento de referencia: estado actual del prototipo HTML estático (junio 2026).

## 1. Qué es ViajecitosCheck

**ViajecitosCheck** es una aplicación web orientada a la **planificación emocional y práctica de viajes**. No es solo un checklist: combina organización (documentos, presupuesto, tareas), visualización de sueños (destinos deseados), motivación (frases, quiz, rituales) y un diario de viajes personal.

El tono del producto es **cálido, aspiracional y premium**: glassmorphism, gradientes suaves y copy en español que habla de “convertir sueños en experiencias reales”.

---

## 2. Inventario de páginas

| Página | Archivo | Propósito principal |
|--------|---------|---------------------|
| Inicio | `index.html` | Landing, progreso global, rituales, preview de sueños, auth local |
| Agenda | `agenda-viaje.html` | Checklist de preparación, energía del viaje, presupuesto |
| Mapa de sueños | `mapa-suenos.html` | CRUD de destinos soñados con foto, prioridad y estado |
| Blog | `blog-viajes.html` | Diario de viajes con posts, fotos y reflexión antes/después |
| Inspiración | `inspiracion-viajera.html` | Galería editorial de artículos (contenido estático) |
| Frases | `frases-inspiracionales.html` | Frases aleatorias + favoritos |
| Descubrir | `descubre-tu-viaje.html` | Quiz corto → sugerencia de destino por estilo |

**Total:** 7 páginas HTML independientes, sin bundler ni framework.

---

## 3. Arquitectura actual

```
viajecitoscheck/
├── index.html
├── agenda-viaje.html
├── mapa-suenos.html
├── blog-viajes.html
├── inspiracion-viajera.html
├── frases-inspiracionales.html
├── descubre-tu-viaje.html
└── assets/css/
    ├── design-system.css   ← tokens y base (Inter + Poppins)
    ├── components.css      ← header, cards, botones, formularios
    └── pages.css           ← layouts por página (.page-home, .page-agenda…)
```

### Patrón técnico

- **Multi-page application (MPA)** pura: cada HTML es autónomo.
- **CSS duplicado masivo:** cada página incluye ~500–1700 líneas de `<style>` inline (tema lilac/rosa “legacy”) **más** los 3 CSS compartidos al final del `<head>`.
- **JavaScript inline** al pie de cada página: sin módulos, sin TypeScript, sin tests.
- **Persistencia 100 % local:** `localStorage` del navegador; no hay servidor ni API.
- **Auth simulada:** solo en `index.html` hay modal de perfil; el resto redirige a inicio para “Crear perfil / Iniciar sesión”.

---

## 4. Design system (colores actuales canónicos)

Los archivos compartidos en `assets/css/` definen el **sistema de diseño objetivo** (glass + azul/morado/amarillo):

| Token | Valor | Uso |
|-------|-------|-----|
| `--color-blue` | `#3b82f6` | Links, focus, acentos |
| `--color-purple` | `#8b5cf6` | Gradientes, hover |
| `--color-yellow` | `#ffd60a` | CTA gradient, highlights |
| `--color-text` | `#0f172a` | Texto principal |
| `--color-muted` | `#64748b` | Texto secundario |
| `--glass-bg` | `rgba(255,255,255,0.56)` | Superficies glass |
| `--gradient-cta` | blue → purple → yellow | Botones primarios |
| `--gradient-bg` | radiales + `#f8fafc` | Fondo de página |
| Tipografías | Inter (cuerpo), Poppins (títulos) | — |
| Modo oscuro | `html[data-theme="dark"]` | Variables alternativas |

### Conflicto de estilos detectado

Cada HTML conserva un **tema legacy lilac/rosa** (`#7c3aed`, `#db2777`, `#fdf4ff`, Quicksand) en `<style>` inline. Los CSS externos lo **sobreescriben parcialmente** con `!important`, generando:

- Especificidad alta y difícil de mantener
- Inconsistencias visuales entre páginas
- Peso de descarga innecesario (~100 KB+ de CSS repetido por página)

**Recomendación de estética:** unificar en el design system azul/morado/amarillo y eliminar el bloque inline legacy.

---

## 5. Funcionalidades por módulo

### 5.1 Inicio (`index.html`)

- Hero cinematográfico con imagen Unsplash y CTA principal
- Barra de progreso ligada al checklist de la agenda
- **Rituales:** cuenta regresiva, mensaje al “futuro yo”, momentos de viaje, retos viajeros
- Preview de los 3 destinos top del mapa de sueños
- Botón “Felicidad” con contador, racha diaria y toast animado
- **Perfil de usuario:** modal crear/editar (nombre, email, foto en base64)
- **Login local:** valida email contra perfil guardado (sin contraseña ni servidor)

### 5.2 Agenda (`agenda-viaje.html`)

- **35 ítems** de checklist en 4 categorías (documentos, reservas, salud/equaje, preparación final)
- Barra de progreso global
- Slider de “energía del viaje” (0–100 %)
- **Presupuesto:** total, reserva del viaje, filas dinámicas de ahorro por período, barra de progreso de ahorro
- Acciones: marcar todo, desmarcar, borrar progreso

### 5.3 Mapa de sueños (`mapa-suenos.html`)

- Formulario: destino, prioridad (alta/media/baja), estado (sueño/en proceso/logrado), ambiente, nota, imagen obligatoria
- Imágenes guardadas como **data URL en localStorage**
- Spotlight del destino destacado, filtros por estado, botón “No sé a dónde ir” (aleatorio)
- Tarjetas con overlay de título sobre la foto

### 5.4 Blog (`blog-viajes.html`)

- Crear posts con título, destino, fecha, texto, múltiples fotos
- Límite ~5 MB total en localStorage
- Panel de reflexión “antes / después” del viaje

### 5.5 Inspiración (`inspiracion-viajera.html`)

- 6 artículos estáticos con imágenes Unsplash (solo lectura)

### 5.6 Frases (`frases-inspiracionales.html`)

- Array de frases en JS; botón “Nueva frase”
- Favoritos persistidos en localStorage

### 5.7 Descubrir (`descubre-tu-viaje.html`)

- Quiz de 3 preguntas → scoring `relax | aventura | social`
- Resultado con CTA al mapa y blog; historial en localStorage

---

## 6. Claves de localStorage

| Clave | Página | Contenido |
|-------|--------|-----------|
| `devtata-theme` | Todas | `light` / `dark` |
| `devtata-user-profile` | Inicio | `{ name, email, photoSrc, updatedAt }` |
| `devtata-auth` | Inicio | Legacy, migrado a profile |
| `devtata-trip-checklist` | Agenda + Inicio | `{ [itemId]: true }` |
| `devtata-trip-energy` | Agenda | `"0"–"100"` |
| `devtata-trip-budget` | Agenda | `{ total, reserve, rows[] }` |
| `devtata-dream-map` | Mapa + Inicio | `{ items: Dream[] }` |
| `devtata-travel-blog` | Blog | `{ posts: Post[] }` |
| `devtata-blog-reflection` | Blog | `{ before, after, updatedAt }` |
| `devtata-felicidad-count` | Inicio | contador numérico |
| `devtata-felicidad-meta` | Inicio | `{ days[], streak }` |
| `devtata-home-countdown` | Inicio | `{ date }` |
| `devtata-home-future-self` | Inicio | `{ message, revealAt? }` |
| `devtata-home-moments` | Inicio | `[{ text, createdAt }]` |
| `devtata-home-retos` | Inicio | `[{ id, text, done }]` |
| `devtata-quiz-history` | Descubrir | `{ winner, at }` |
| frases favoritos | Frases | array de índices |

**Implicación:** los datos son **por navegador y dispositivo**; no hay sync, backup ni multi-usuario real.

---

## 7. Auth actual (limitaciones)

- No hay contraseña, JWT ni sesión de servidor
- “Iniciar sesión” = comprobar que el email existe en `localStorage`
- Foto de perfil en base64 (máx. ~1.5 MB)
- Otras páginas muestran botones de auth que apuntan a `index.html` pero **no comparten** la lógica del modal

---

## 8. Fortalezas del prototipo

1. **Propuesta de valor clara** y copy emocional bien trabajado
2. **Design system externo** ya definido con tokens, dark mode y componentes reutilizables
3. **Funcionalidad rica** para un MVP sin backend (agenda + sueños + blog + gamificación)
4. **Accesibilidad parcial:** `aria-label`, roles, navegación por teclado en algunos controles
5. **Responsive:** breakpoints en CSS para móvil (~640–980 px)

---

## 9. Deuda técnica y riesgos

| Área | Problema | Impacto |
|------|----------|---------|
| CSS | ~80 % duplicado inline + overrides `!important` | Mantenimiento, bugs visuales |
| JS | Código copiado (theme toggle, nav) en 7 archivos | Drift, bugs inconsistentes |
| Datos | localStorage + imágenes base64 | Límite ~5–10 MB, pérdida al limpiar cache |
| Auth | Falsa seguridad, sin contraseña | No apto para producción |
| SEO / routing | URLs `.html` fijas | Sin SPA benefits, sin meta dinámico |
| Testing | Cero tests | Regresiones al migrar |
| Contenido | Artículos y frases hardcodeados | No CMS |
| Prefijo keys | `devtata-*` (nombre anterior?) | Confusión de marca |

---

## 10. Mockups de mejora estética

Se generaron referencias visuales unificando el design system azul/morado/amarillo (sin tema lilac legacy):

| Pantalla | Archivo |
|----------|---------|
| Home | [`mockups/mockup-home-viajecitoscheck.png`](mockups/mockup-home-viajecitoscheck.png) |
| Agenda | [`mockups/mockup-agenda-viajecitoscheck.png`](mockups/mockup-agenda-viajecitoscheck.png) |
| Mapa de sueños | [`mockups/mockup-mapa-suenos-viajecitoscheck.png`](mockups/mockup-mapa-suenos-viajecitoscheck.png) |

### Mejoras visuales propuestas (respecto al HTML actual)

1. **Eliminar corazones flotantes y gradientes rosas** del bloque inline; usar solo `--gradient-bg` y glass del design system
2. **Hero home:** mantener layout 2 columnas con panel glass oscuro sobre foto (ya esbozado en `pages.css`)
3. **Jerarquía tipográfica:** Poppins solo en H1–H3; Inter en todo lo demás; evitar gradient text en títulos salvo hero
4. **Espaciado consistente:** usar tokens `--space-*` en lugar de valores sueltos
5. **Cards:** un solo estilo de borde/sombra; hover uniforme con `--color-blue` en borde
6. **CTA:** siempre `--gradient-cta` con texto blanco
7. **Mobile:** nav colapsable (ya existe `.nav-toggle`); unificar comportamiento en un componente Layout

---

## 11. Modelo de datos (borrador para migración)

```typescript
// Usuario (Supabase Auth + profiles)
Profile {
  id: uuid          // auth.users.id
  display_name: string
  avatar_url: string | null
  created_at: timestamp
}

// Sueños
Dream {
  id: uuid
  user_id: uuid
  place: string
  priority: 'alta' | 'media' | 'baja'
  status: 'sueno' | 'en_proceso' | 'logrado'
  mood: 'relax' | 'aventura' | 'social' | 'desconexion'
  note: string | null
  image_path: string  // Supabase Storage
  created_at: timestamp
}

// Agenda
ChecklistState {
  user_id: uuid
  item_id: string
  checked: boolean
}
TripEnergy { user_id, value: 0-100 }
Budget { user_id, total, reserve, rows: { label, amount }[] }

// Blog
Post { id, user_id, title, destination, date, body, images[] }
Reflection { user_id, before, after }

// Home rituals
Countdown { user_id, trip_date }
FutureSelfMessage { user_id, message, reveal_at? }
Moment { id, user_id, text, created_at }
Reto { id, user_id, text, done }
HappinessMeta { user_id, count, streak_days[] }

// Contenido editorial (opcional, seed data)
Article { slug, title, description, image_url }
Quote { text, author? }
QuizResult { user_id, winner, completed_at }
```

---

## 12. Conclusión

ViajecitosCheck es un **prototipo funcional y bien pensado en UX**, con un design system moderno ya esbozado pero **saboteado por CSS/JS duplicado** en cada página. El siguiente paso natural es migrar a **Vite + React (o Vue) + Supabase** para unificar UI, auth real, persistencia en nube y storage de imágenes.

El plan de trabajo detallado está en [`plan-01-migracion-vite-supabase.md`](plan-01-migracion-vite-supabase.md).
